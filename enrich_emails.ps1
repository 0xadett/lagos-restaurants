<#
.SYNOPSIS
    Enrich Lagos restaurant leads with emails via Hunter.io Domain Search API
.DESCRIPTION
    Reads the leads CSV, searches Hunter.io for emails on each restaurant's
    domain, and outputs an enriched CSV with email columns added.
    Free tier: 25 domain searches/month.
#>

$ErrorActionPreference = "SilentlyContinue"

# Load API key from .env file
$envFile = Join-Path $PSScriptRoot ".env"
if (-not (Test-Path $envFile)) { $envFile = Join-Path (Split-Path $PSScriptRoot) ".env" }
if (Test-Path $envFile) {
    Get-Content $envFile | ForEach-Object {
        if ($_ -match "^\s*HUNTER_API_KEY\s*=\s*(.+)$") { $script:ApiKey = $Matches[1].Trim() }
    }
}
if (-not $ApiKey) {
    Write-Host "ERROR: HUNTER_API_KEY not found. Add it to .env file." -ForegroundColor Red
    exit 1
}
$inputCsv = "e:\lagos restaurants\lagos_restaurants_leads.csv"
$outputCsv = "e:\lagos restaurants\lagos_restaurants_leads_enriched.csv"

# Social media domains to skip (won't return useful emails)
$skipDomains = @(
    "facebook.com", "www.facebook.com", "instagram.com", "www.instagram.com",
    "twitter.com", "x.com", "tiktok.com", "youtube.com", "linkedin.com"
)

# Free builder domains to skip
$skipBuilderDomains = @(
    "olitt.io", "ezshoppers.co", "linktr.ee", "bio.link", "carrd.co"
)

function Get-CleanDomain {
    param([string]$website)
    if (-not $website -or $website.Trim() -eq "") { return $null }
    $url = $website.Trim()
    if ($url -notmatch "^https?://") { $url = "https://$url" }
    try {
        $uri = [System.Uri]::new($url)
        $domain = $uri.Host.ToLower() -replace "^www\.", ""
        # Skip social media
        foreach ($sd in $skipDomains) {
            $clean = $sd -replace "^www\.", ""
            if ($domain -eq $clean -or $domain.EndsWith(".$clean")) { return $null }
        }
        # Skip known builders where we won't find restaurant emails
        foreach ($bd in $skipBuilderDomains) {
            if ($domain -eq $bd -or $domain.EndsWith(".$bd")) { return $null }
        }
        return $domain
    }
    catch { return $null }
}

function Search-HunterDomain {
    param([string]$domain)
    
    $url = "https://api.hunter.io/v2/domain-search?domain=$domain&api_key=$ApiKey"
    
    try {
        $response = Invoke-RestMethod -Uri $url -Method Get -TimeoutSec 15
        $emails = @()
        $pattern = ""
        
        if ($response.data.emails) {
            foreach ($entry in $response.data.emails) {
                $emails += [PSCustomObject]@{
                    Email      = $entry.value
                    Type       = $entry.type       # personal or generic
                    Confidence = $entry.confidence
                    FirstName  = $entry.first_name
                    LastName   = $entry.last_name
                    Position   = $entry.position
                }
            }
        }
        if ($response.data.pattern) {
            $pattern = $response.data.pattern
        }
        
        return @{ Emails = $emails; Pattern = $pattern; Error = $null }
    }
    catch {
        $errMsg = $_.Exception.Message
        if ($errMsg.Length -gt 150) { $errMsg = $errMsg.Substring(0, 150) }
        return @{ Emails = @(); Pattern = ""; Error = $errMsg }
    }
}

# ── MAIN ──
Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "  EMAIL ENRICHMENT via Hunter.io" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan

# Check API key by querying account info
Write-Host "`nVerifying API key..." -NoNewline
try {
    $acct = Invoke-RestMethod -Uri "https://api.hunter.io/v2/account?api_key=$ApiKey" -TimeoutSec 10
    $searchesUsed = $acct.data.requests.searches.used
    $searchesAvail = $acct.data.requests.searches.available
    Write-Host " OK" -ForegroundColor Green
    Write-Host "  Account: $($acct.data.email)"
    Write-Host "  Searches used: $searchesUsed / $searchesAvail"
    $remaining = $searchesAvail - $searchesUsed
    Write-Host "  Remaining: $remaining searches" -ForegroundColor $(if ($remaining -gt 10) { "Green" } else { "Yellow" })
}
catch {
    Write-Host " FAILED" -ForegroundColor Red
    Write-Host "  Error: $($_.Exception.Message)" -ForegroundColor Red
    Write-Host "  Please check your API key and try again."
    exit 1
}

# Load leads
$rows = Import-Csv $inputCsv
Write-Host "`nLoaded $($rows.Count) restaurant leads`n"

# Identify searchable domains
$searchList = @()
foreach ($row in $rows) {
    $domain = Get-CleanDomain -website $row.Website
    if ($domain) {
        $searchList += @{ Row = $row; Domain = $domain }
    }
}

Write-Host "Restaurants with searchable domains: $($searchList.Count)"
Write-Host "Restaurants without (no website/social only): $($rows.Count - $searchList.Count)"

if ($searchList.Count -gt $remaining) {
    Write-Host ""
    Write-Host "WARNING: You need $($searchList.Count) searches but only $remaining remain." -ForegroundColor Yellow
    Write-Host "Will search first $remaining domains." -ForegroundColor Yellow
    $searchList = $searchList | Select-Object -First $remaining
}

Write-Host ""
Write-Host "------------------------------------------------------"

# Search each domain
$emailResults = @{}  # keyed by restaurant name
$totalFound = 0

for ($i = 0; $i -lt $searchList.Count; $i++) {
    $item = $searchList[$i]
    $name = $item.Row.Name
    $domain = $item.Domain
    
    Write-Host "[$($i+1)/$($searchList.Count)] " -NoNewline -ForegroundColor DarkGray
    Write-Host "$name" -NoNewline -ForegroundColor White
    Write-Host " ($domain) " -NoNewline -ForegroundColor DarkGray
    
    $result = Search-HunterDomain -domain $domain
    $emailResults[$name] = $result
    
    if ($result.Error) {
        Write-Host "ERROR: $($result.Error)" -ForegroundColor Red
    }
    elseif ($result.Emails.Count -gt 0) {
        $totalFound++
        $emailList = ($result.Emails | Select-Object -First 3 | ForEach-Object { $_.Email }) -join ", "
        $extra = if ($result.Emails.Count -gt 3) { " (+$($result.Emails.Count - 3) more)" } else { "" }
        Write-Host "Found $($result.Emails.Count): $emailList$extra" -ForegroundColor Green
    }
    else {
        Write-Host "No emails found" -ForegroundColor Yellow
    }
    
    # Rate limiting
    if ($i -lt $searchList.Count - 1) {
        Start-Sleep -Seconds 2
    }
}

Write-Host ""
Write-Host "------------------------------------------------------"

# Build enriched output
$enriched = @()

foreach ($row in $rows) {
    $name = $row.Name
    $newRow = [ordered]@{}
    
    # Copy all existing columns
    foreach ($prop in $row.PSObject.Properties) {
        $newRow[$prop.Name] = $prop.Value
    }
    
    # Add email columns
    if ($emailResults.ContainsKey($name)) {
        $res = $emailResults[$name]
        if ($res.Error) {
            $newRow["Emails Found"] = ""
            $newRow["Best Email"] = ""
            $newRow["Best Email Confidence"] = ""
            $newRow["Email Pattern"] = ""
            $newRow["Email Search Status"] = "Error: $($res.Error)"
        }
        elseif ($res.Emails.Count -gt 0) {
            $allEmails = ($res.Emails | ForEach-Object { $_.Email }) -join "; "
            $best = $res.Emails | Sort-Object -Property Confidence -Descending | Select-Object -First 1
            $newRow["Emails Found"] = $allEmails
            $newRow["Best Email"] = $best.Email
            $newRow["Best Email Confidence"] = $best.Confidence
            $newRow["Email Pattern"] = $res.Pattern
            $newRow["Email Search Status"] = "Found"
        }
        else {
            $newRow["Emails Found"] = ""
            $newRow["Best Email"] = ""
            $newRow["Best Email Confidence"] = ""
            $newRow["Email Pattern"] = $res.Pattern
            $newRow["Email Search Status"] = "No emails found for domain"
        }
    }
    else {
        $domain = Get-CleanDomain -website $row.Website
        $reason = if (-not $row.Website -or $row.Website.Trim() -eq "") {
            "No website"
        }
        elseif (-not $domain) {
            "Skipped (social media / builder link)"
        }
        else {
            "Not searched (quota limit)"
        }
        $newRow["Emails Found"] = ""
        $newRow["Best Email"] = ""
        $newRow["Best Email Confidence"] = ""
        $newRow["Email Pattern"] = ""
        $newRow["Email Search Status"] = $reason
    }
    
    $enriched += [PSCustomObject]$newRow
}

# Export
$enriched | Export-Csv -Path $outputCsv -NoTypeInformation -Encoding UTF8

Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "  EMAIL ENRICHMENT COMPLETE" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Output: $outputCsv" -ForegroundColor Green
Write-Host ""
Write-Host "  Domains searched:     $($searchList.Count)"
Write-Host "  Emails found for:     $totalFound restaurants" -ForegroundColor $(if ($totalFound -gt 0) { "Green" } else { "Yellow" })
Write-Host "  No emails found:      $($searchList.Count - $totalFound)"
Write-Host "  Skipped (no domain):  $($rows.Count - $searchList.Count)"
Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
