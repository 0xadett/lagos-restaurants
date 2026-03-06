---
name: local-lead-generation
description: >
  Generates qualified local business leads by scraping Google Maps via Apify,
  analyzing web presence to score and tier each lead, and enriching with
  contact emails via Hunter.io. Use when the user asks to find leads,
  prospect local businesses, build a lead list, scrape Google Maps,
  qualify businesses for outreach, or enrich contacts with emails.
---

# Local Lead Generation Pipeline

> Scrape → Qualify → Enrich → Outreach-ready CSV

## When to Use This Skill

- User wants to find local businesses in a specific city/niche as potential clients
- User asks to scrape Google Maps for leads
- User wants to qualify businesses by their web presence
- User needs contact emails for a list of businesses
- User asks to build an outreach list for a service (web design, marketing, etc.)

## Prerequisites

| Requirement | Details |
|---|---|
| **Apify account** | Free tier works. Get an API token at https://console.apify.com/settings/integrations |
| **Hunter.io account** | Free tier gives 25 searches/month. Get API key at https://hunter.io/api-keys |
| **PowerShell** | v5.1+ (ships with Windows). Scripts use `Invoke-RestMethod` and `Invoke-WebRequest` |

## Workflow

Use the following checklist to track progress. Copy it into your response when starting.

```markdown
- [ ] **Step 1 — Define the campaign** (city, niche, service, search terms)
- [ ] **Step 2 — Scrape Google Maps** via Apify actor `compass/crawler-google-places`
- [ ] **Step 3 — Qualify leads** by running `scripts/qualify_leads.ps1`
- [ ] **Step 4 — Enrich with emails** by running `scripts/enrich_emails.ps1`
- [ ] **Step 5 — Generate summary** (README, top leads table, next steps)
```

---

## Step 1 — Define the Campaign

Ask the user for these parameters (provide sensible defaults where possible):

| Parameter | Example | Default |
|---|---|---|
| **City / Region** | Lagos, Nigeria | *(required)* |
| **Business niche** | Restaurants | *(required)* |
| **Service being sold** | Web design | Web design |
| **Search terms** | "top restaurants", "best restaurants", "fine dining" | "top {niche}", "best {niche}" |
| **Minimum rating** | 4.0 | 4.0 |
| **Max results** | 50 | 50 |
| **Budget cap (Apify)** | $0.20 | $0.20 |
| **Premium neighborhoods** | Victoria Island, Ikoyi | *(optional)* |
| **Hunter.io API key** | — | *(required for Step 4)* |
| **Apify API token** | — | *(required for Step 2)* |

Create a project folder named after the campaign, e.g. `lagos restaurants/`.

---

## Step 2 — Scrape Google Maps via Apify

### Option A: Apify MCP (if configured)

If the user has Apify MCP configured in their editor, use the Apify MCP tools directly:

1. Call the Apify actor `compass/crawler-google-places` with the run input below.
2. Wait for the run to finish.
3. Download the dataset as CSV into the project folder as `{project}_raw.csv`.

### Option B: Apify REST API (no MCP)

Use the Apify REST API directly via PowerShell. See `scripts/scrape_google_maps.ps1`.

### Actor Input Template

```json
{
  "searchStringsArray": ["top restaurants in Lagos", "best restaurants in Lagos", "fine dining Lagos"],
  "locationQuery": "Lagos, Nigeria",
  "maxCrawledPlacesPerSearch": 20,
  "language": "en",
  "includeWebResults": false,
  "scrapeDirectories": false,
  "deeperCityScrape": false,
  "onePerQuery": false,
  "categoryFilterWords": "",
  "skipClosedPlaces": true,
  "placeMinimumStars": "4"
}
```

### Required Output Columns

The raw CSV must include (map Apify column names → canonical names):

| Apify Field | Canonical Column | Description |
|---|---|---|
| `title` | Name | Business name |
| `totalScore` | Rating | Google rating (1–5) |
| `reviewsCount` | Reviews | Number of reviews |
| `categoryName` | Category | Business type |
| `address` | Address | Full address |
| `neighborhood` | Neighborhood | Area/district |
| `phone` | Phone | Phone number |
| `website` | Website | Website URL |
| `url` | Google Maps URL | Maps listing link |

After downloading, deduplicate by Name.

---

## Step 3 — Qualify Leads

Run the qualification script. It will:

1. **Classify web presence** for each business:
   - `None` — no website at all
   - `Social Only` — Instagram, Facebook, etc. used as "website"
   - `Cheap Builder` — olitt.io, wixsite, ezshoppers, Carrd, etc.
   - `Has Website` — real domain

2. **Test website quality** (for businesses that have a real site):
   - Is it reachable?
   - Has SSL?
   - Mobile-friendly? (viewport meta check)
   - Uses a page builder? (scans HTML for Elementor, Squarespace, Shopify, Wix, Webflow, etc.)
   - Load time (flags sites > 3s)

3. **Score leads 0–100** using this rubric:

   | Factor | Points | Condition |
   |---|---|---|
   | No website | +40 | |
   | Social-media-only | +45 | Higher because they care about branding |
   | Website DOWN | +38 | |
   | Cheap builder link | +35 | |
   | Builder-detected site | +30 | |
   | No SSL | +25 | |
   | Slow site (>3s) | +20 | |
   | Not mobile-friendly | +18 | |
   | Decent website | +5 | |
   | 1000+ reviews | +20 | |
   | 500+ reviews | +15 | |
   | 100+ reviews | +10 | |
   | 20+ reviews | +5 | |
   | Rating ≥ 4.5 | +10 | |
   | Rating ≥ 4.0 | +5 | |
   | Phone available | +5 | |
   | Premium neighborhood | +10 | User-defined list |
   | Any neighborhood | +3 | |

4. **Tier the leads:**

   | Tier | Score | Label |
   |---|---|---|
   | 🔥 Tier 1 | 65–100 | HOT LEAD |
   | 🟡 Tier 2 | 50–64 | Strong Lead |
   | ⬜ Tier 3 | 35–49 | Warm Lead |
   | ⚪ Tier 4 | 0–34 | Low Priority |

5. **Generate a pitch strategy** tailored to each web-presence type.

### Running the Script

```powershell
# Edit the top variables in the script first:
#   $inputCsv  — path to the raw CSV from Step 2
#   $outputCsv — path for the qualified output CSV
#   $premiumNeighborhoods — neighborhoods that get bonus points

& "./scripts/qualify_leads.ps1"
```

### Output Columns Added

| Column | Description |
|---|---|
| Lead Score | 0–100 composite |
| Lead Tier | Tier 1 through 4 |
| Web Presence | None / Social Only / Cheap Builder / Has Website |
| Website Domain | Extracted clean domain |
| Social Platform | Instagram, Facebook, etc. |
| Site Reachable | Yes / NO / N/A |
| Has SSL | Yes / No / N/A |
| Mobile Friendly | Yes / No / N/A |
| Uses Builder | Detected builder name |
| Load Time (ms) | Response time |
| Scoring Reasons | Human-readable explanation |
| Pitch Strategy | Suggested sales pitch |

---

## Step 4 — Enrich with Emails

Run the email enrichment script. It will:

1. Verify the Hunter.io API key and show remaining search quota.
2. Extract clean domains (skip social media and builder hosts).
3. Search Hunter.io Domain Search API for each domain.
4. Respect rate limits (2s between requests) and quota caps.
5. Append email columns to the qualified CSV.

### Running the Script

```powershell
# Edit the top variables in the script first:
#   $ApiKey    — your Hunter.io API key
#   $inputCsv  — path to the qualified CSV from Step 3
#   $outputCsv — path for the enriched output CSV

& "./scripts/enrich_emails.ps1"
```

### Output Columns Added

| Column | Description |
|---|---|
| Emails Found | All discovered emails (semicolon-separated) |
| Best Email | Highest-confidence email |
| Best Email Confidence | Hunter.io confidence score (0–100) |
| Email Pattern | Common email format for domain (e.g. `{first}@`) |
| Email Search Status | Found / No emails / No website / Skipped / Error |

### Domains That Are Skipped

- Social media: facebook.com, instagram.com, twitter.com, x.com, tiktok.com, youtube.com, linkedin.com
- Free builders: olitt.io, ezshoppers.co, linktr.ee, bio.link, carrd.co

---

## Step 5 — Generate Summary

After the pipeline completes, generate a `README.md` in the project folder with:

1. **Campaign summary** — city, niche, number of leads scraped
2. **Lead tier distribution** — count per tier, table format
3. **Top 10 hottest leads** — table with Score, Name, Reviews, "Why they're hot"
4. **Emails discovered** — table with Restaurant, Best Email, Other Emails
5. **File manifest** — what each file in the folder does
6. **CSV column reference** — all columns and their meanings
7. **Next steps** — outreach suggestions, expansion ideas

---

## Customization Points

When adapting this pipeline for a different campaign:

- **Scoring rubric**: Edit `Get-LeadScore` in `qualify_leads.ps1`. The web-presence factor is the biggest lever. Adjust point values to match the service being sold.
- **Pitch strategies**: Edit `Get-PitchStrategy` to match the service (e.g. SEO, marketing, app dev instead of web design).
- **Builder detection**: Add builder signatures to `$builderSignatures` if you encounter new ones.
- **Premium neighborhoods**: Change the `$premiumNeighborhoods` array for each city.
- **Niche-specific logic**: For non-restaurant niches, some quality signals may differ (e.g. e-commerce sites should check for payment integration).

---

## Resources

- [Qualify Leads Script](scripts/qualify_leads.ps1) — Web presence analysis + lead scoring
- [Enrich Emails Script](scripts/enrich_emails.ps1) — Hunter.io email enrichment
- [Scrape Google Maps Script](scripts/scrape_google_maps.ps1) — Apify REST API scraper
- [Example Output](examples/example_output_columns.md) — Full column reference
