# Example Output Columns Reference

This shows the full 26-column CSV schema produced by the complete pipeline
(scrape → qualify → enrich).

## Example Usage

```powershell
# ── Step 1: Scrape Google Maps ──
& "./.agent/skills/local-lead-generation/scripts/scrape_google_maps.ps1" `
    -ApifyToken "apify_api_XXXXX" `
    -City "Lagos, Nigeria" `
    -Niche "restaurants" `
    -SearchTerms @("top restaurants in Lagos", "best restaurants in Lagos", "fine dining Lagos") `
    -MinRating 4 `
    -MaxResults 20 `
    -OutputCsv "./lagos_restaurants_raw.csv"

# ── Step 2: Qualify Leads ──
& "./.agent/skills/local-lead-generation/scripts/qualify_leads.ps1" `
    -InputCsv "./lagos_restaurants_raw.csv" `
    -OutputCsv "./lagos_restaurants_qualified.csv" `
    -ServiceType "web design" `
    -PremiumNeighborhoods @("Victoria Island", "Ikoyi")

# ── Step 3: Enrich with Emails ──
& "./.agent/skills/local-lead-generation/scripts/enrich_emails.ps1" `
    -ApiKey "hunter_io_api_key_here" `
    -InputCsv "./lagos_restaurants_qualified.csv" `
    -OutputCsv "./lagos_restaurants_final.csv"
```

## Full Column Reference (26 columns)

### Lead Scoring Columns (added by qualify_leads.ps1)

| # | Column | Type | Example |
|---|--------|------|---------|
| 1 | Lead Score | Int (0–100) | `85` |
| 2 | Lead Tier | String | `Tier 1 - HOT LEAD` |
| 3 | Scoring Reasons | String | `Social media only (Facebook); Very established (1927 reviews); Premium area (Victoria Island)` |
| 4 | Pitch Strategy | String | `They invest in Facebook branding - show how a website converts followers into customers.` |

### Business Info Columns (from Google Maps scrape)

| # | Column | Type | Example |
|---|--------|------|---------|
| 5 | Name | String | `Cilantro Lagos` |
| 6 | Rating | Float | `4.7` |
| 7 | Reviews | Int | `1927` |
| 8 | Category | String | `Fine dining restaurant` |
| 9 | Address | String | `23 Akin Adesola St, V.I., Lagos` |
| 10 | Neighborhood | String | `Victoria Island` |
| 11 | Phone | String | `+234 812 345 6789` |
| 12 | Website | String | `https://facebook.com/cilantrolagos` |
| 13 | Google Maps URL | String | `https://maps.google.com/?cid=...` |

### Web Analysis Columns (added by qualify_leads.ps1)

| # | Column | Type | Values |
|---|--------|------|--------|
| 14 | Web Presence | Enum | `None` / `Social Only` / `Cheap Builder` / `Has Website` |
| 15 | Website Domain | String | `cilantrolagos.com` or empty |
| 16 | Social Platform | String | `Instagram` / `Facebook` / empty |
| 17 | Site Reachable | Enum | `Yes` / `NO` / `N/A` |
| 18 | Has SSL | Enum | `Yes` / `No` / `N/A` |
| 19 | Mobile Friendly | Enum | `Yes` / `No` / `N/A` |
| 20 | Uses Builder | String | `elementor` / `squarespace` / empty |
| 21 | Load Time (ms) | Int | `1250` or empty |

### Email Enrichment Columns (added by enrich_emails.ps1)

| # | Column | Type | Example |
|---|--------|------|---------|
| 22 | Emails Found | String (;-sep) | `info@example.com; john@example.com` |
| 23 | Best Email | String | `info@example.com` |
| 24 | Best Email Confidence | Int (0–100) | `92` |
| 25 | Email Pattern | String | `{first}` |
| 26 | Email Search Status | String | `Found` / `No emails found for domain` / `No website` / `Skipped (social media)` / `Error: ...` |

## Lead Tier Thresholds

| Tier | Score Range | Label | Recommended Action |
|------|------------|-------|--------------------|
| 🔥 Tier 1 | 65–100 | HOT LEAD | Immediate outreach — phone call + personalized email |
| 🟡 Tier 2 | 50–64 | Strong Lead | Outreach within the week — email with portfolio |
| ⬜ Tier 3 | 35–49 | Warm Lead | Add to nurture sequence — monthly check-in |
| ⚪ Tier 4 | 0–34 | Low Priority | Monitor — revisit quarterly |
