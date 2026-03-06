<#
.SYNOPSIS
    Scrape local businesses from Google Maps via the Apify REST API.
.DESCRIPTION
    Calls the Apify actor "compass/crawler-google-places" with configurable
    search terms, city, and filters. Downloads the dataset as CSV with
    canonical column names ready for the qualify_leads pipeline.
.PARAMETER ApifyToken
    Your Apify API token (from https://console.apify.com/settings/integrations).
.PARAMETER City
    City and country, e.g. "Lagos, Nigeria".
.PARAMETER Niche
    Business type, e.g. "restaurants".
.PARAMETER SearchTerms
    Comma-separated search queries. Defaults to "top {Niche} in {City}".
.PARAMETER MinRating
    Minimum Google star rating (1-5). Default: 4.
.PARAMETER MaxResults
    Max results per search term. Default: 20.
.PARAMETER OutputCsv
    Path for the output CSV. Default: ./{niche}_raw.csv
.PARAMETER BudgetUsd
    Max Apify spend in USD. Default: 0.20.
#>

param(
    [Parameter(Mandatory=$true)]
    [string]$ApifyToken,

    [Parameter(Mandatory=$true)]
    [string]$City,

    [Parameter(Mandatory=$true)]
    [string]$Niche,

    [string[]]$SearchTerms,

    [double]$MinRating = 4,

    [int]$MaxResults = 20,

    [string]$OutputCsv,

    [double]$BudgetUsd = 0.20
)

$ErrorActionPreference = "Stop"

# Defaults
if (-not $SearchTerms -or $SearchTerms.Count -eq 0) {
    $SearchTerms = @("top $Niche in $City", "best $Niche in $City")
}
if (-not $OutputCsv) {
    $safeName = ($Niche -replace "[^a-zA-Z0-9]", "_").ToLower()
    $OutputCsv = "./${safeName}_raw.csv"
}

Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "  GOOGLE MAPS SCRAPER via Apify" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  City:          $City"
Write-Host "  Niche:         $Niche"
Write-Host "  Search terms:  $($SearchTerms -join ', ')"
Write-Host "  Min rating:    $MinRating stars"
Write-Host "  Max results:   $MaxResults per term"
Write-Host "  Budget cap:    $$BudgetUsd"
Write-Host "  Output:        $OutputCsv"
Write-Host ""

# Build actor input
$actorInput = @{
    searchStringsArray            = $SearchTerms
    locationQuery                 = $City
    maxCrawledPlacesPerSearch     = $MaxResults
    language                      = "en"
    includeWebResults             = $false
    scrapeDirectories             = $false
    deeperCityScrape              = $false
    onePerQuery                   = $false
    skipClosedPlaces              = $true
    placeMinimumStars             = "$MinRating"
} | ConvertTo-Json -Depth 5

$actorId = "compass~crawler-google-places"
$headers = @{ "Authorization" = "Bearer $ApifyToken"; "Content-Type" = "application/json" }

# Start the actor run
Write-Host "Starting Apify actor run..." -ForegroundColor Yellow
$runUrl = "https://api.apify.com/v2/acts/$actorId/runs?maxTotalChargeUsd=$BudgetUsd"

try {
    $run = Invoke-RestMethod -Uri $runUrl -Method Post -Headers $headers -Body $actorInput -TimeoutSec 30
    $runId = $run.data.id
    Write-Host "  Run started: $runId" -ForegroundColor Green
} catch {
    Write-Host "ERROR: Failed to start Apify run." -ForegroundColor Red
    Write-Host "  $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}

# Poll for completion
Write-Host "Waiting for actor to finish..." -ForegroundColor Yellow
$maxWaitSeconds = 300
$elapsed = 0
$pollInterval = 10

do {
    Start-Sleep -Seconds $pollInterval
    $elapsed += $pollInterval
    $statusUrl = "https://api.apify.com/v2/actor-runs/$runId"
    $runInfo = Invoke-RestMethod -Uri $statusUrl -Headers $headers -TimeoutSec 10
    $status = $runInfo.data.status
    Write-Host "  [$elapsed`s] Status: $status" -ForegroundColor DarkGray
} while ($status -eq "RUNNING" -or $status -eq "READY" -and $elapsed -lt $maxWaitSeconds)

if ($status -ne "SUCCEEDED") {
    Write-Host "ERROR: Actor run did not succeed. Final status: $status" -ForegroundColor Red
    exit 1
}

# Download the dataset
$datasetId = $runInfo.data.defaultDatasetId
Write-Host "`nDownloading dataset $datasetId..." -ForegroundColor Yellow
$downloadUrl = "https://api.apify.com/v2/datasets/$datasetId/items?format=json&clean=true"
$items = Invoke-RestMethod -Uri $downloadUrl -Headers $headers -TimeoutSec 60

if (-not $items -or $items.Count -eq 0) {
    Write-Host "WARNING: No results returned." -ForegroundColor Yellow
    exit 0
}

Write-Host "  Downloaded $($items.Count) raw results" -ForegroundColor Green

# Map to canonical columns and deduplicate
$seen = @{}
$rows = @()

foreach ($item in $items) {
    $name = if ($item.title) { $item.title.Trim() } else { "" }
    if (-not $name -or $seen.ContainsKey($name.ToLower())) { continue }
    $seen[$name.ToLower()] = $true

    $rows += [PSCustomObject]@{
        Name              = $name
        Rating            = $item.totalScore
        Reviews           = $item.reviewsCount
        Category          = $item.categoryName
        Address           = $item.address
        Neighborhood      = $item.neighborhood
        Phone             = $item.phone
        Website           = $item.website
        "Google Maps URL" = $item.url
    }
}

# Export
$rows | Export-Csv -Path $OutputCsv -NoTypeInformation -Encoding UTF8

Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "  SCRAPE COMPLETE" -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Total results:  $($items.Count)"
Write-Host "  After dedup:    $($rows.Count)"
Write-Host "  Output file:    $OutputCsv" -ForegroundColor Green
Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
