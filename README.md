# Lagos Restaurants — Lead Generation Pipeline

> **Goal:** Identify top restaurants in Lagos, Nigeria that need web design services, qualify them as leads, and enrich with contact emails.

---

## What We Did

### 1. 🔍 Scraped 51 Top Restaurants from Google Maps
- **Tool:** Apify Google Maps Scraper (`compass/crawler-google-places`)
- **Filters:** Lagos, Nigeria · Minimum 4★ rating · Open businesses only
- **Search terms:** "top restaurants", "best restaurants", "fine dining"
- **Budget:** Stayed within the $0.20 cap
- **Data captured per restaurant:** Name, rating, review count, category, full address, neighborhood, phone, website, Google Maps URL

### 2. 🎯 Qualified All 51 as Web Design Leads
- **Script:** `qualify_leads.ps1`
- **What it checks for each restaurant:**
  - **No website at all** → highest priority lead
  - **Social media only** (Instagram/Facebook as their "website") → strong lead, they invest in branding
  - **Cheap/free website builder** (olitt.io, ezshoppers.co) → upgrade opportunity
  - **Website quality issues** — actually fetched each site and checked:
    - Is the site reachable or DOWN?
    - Has SSL? (browsers flag "Not Secure" without it)
    - Mobile-friendly? (viewport meta tag)
    - Uses a builder? (detected Elementor, Squarespace, Shopify signatures in HTML)
    - Load time (flagged sites over 3 seconds)
  - **Business strength signals:** review count, rating, phone availability
  - **Premium area bonus:** Victoria Island and Ikoyi restaurants scored higher (higher-end, more likely to pay)

#### Lead Scoring (0–100)
| Tier | Score | Count | Description |
|------|-------|-------|-------------|
| 🔥 Tier 1 — HOT LEAD | 65–100 | **31** | No website / social only / bad site + strong brand |
| 🟡 Tier 2 — Strong Lead | 50–64 | **15** | Newer businesses or mild website issues |
| ⬜ Tier 3 — Warm Lead | 35–49 | **5** | Already have decent websites |

### 3. 📧 Enriched with Emails via Hunter.io
- **Tool:** Hunter.io Domain Search API (free tier: 50 searches/month)
- **Searches used:** 16 of 50 (34 remaining)
- **Results:** Found emails for **11 out of 16** searchable restaurants
- 35 restaurants had no searchable domain (no website or social-media-only links)

---

## Top 10 Hottest Leads

| Score | Restaurant | Reviews | Why They're Hot |
|-------|-----------|---------|-----------------|
| 85 | **Cilantro Lagos** | 1,927 | Facebook-only "website", fine dining, Victoria Island |
| 83 | **Eric Kayser - Ikoyi** | 1,977 | Website is completely DOWN, Ikoyi |
| 80 | **Jevinik Restaurant** | 3,687 | No website, most reviewed restaurant in the list |
| 80 | **Golden Gate Restaurant** | 1,146 | No website, Ikoyi premium area |
| 80 | **THE LAGOON** | 2,661 | No website, Victoria Island |
| 80 | **Ox restaurant & lounge** | 1,589 | No website, Victoria Island |
| 80 | **The A Steakhouse** | 1,493 | Using cheap olitt.io builder, 4.6★ |
| 75 | **La Veranda Italian** | 536 | No website, Victoria Island |
| 75 | **Chinatown Restaurant** | 870 | No website, Victoria Island |
| 75 | **Vanilla Moon** | 744 | No website, Victoria Island |

---

## Emails Discovered

| Restaurant | Best Email | Other Emails |
|-----------|-----------|--------------|
| Eric Kayser - Ikoyi | mohamed.hamed@maison-kayser.com | 9 more staff emails |
| NOK by Alara | reservations@nokbyalara.com | 3 more including staff |
| Z Kitchen | info@zkitchen.co | ziad@, zeina@ |
| Vaniti Lagos | corporateservices@vanitilagos.com | — |
| The Smiths | careers@thesmiths.ng | — |
| Izanagi Japanese | reservation@izanagirestaurant.com | — |
| RSVP restaurant | info@rsvplagos.com | — |
| Yellow Chilli | support@yellowchilling.com | — |
| Noir Lagos | info@noir.live | — |
| SLoW | info@slowlagos.com | — |
| SABOR LAGOS | info@saborlagos.com | — |

---

## Files in This Folder

| File | Purpose |
|------|---------|
| `lagos_restaurants_leads_enriched.csv` | **Final dataset** — 51 restaurants with lead scores, web analysis, emails (26 columns) |
| `qualify_leads.ps1` | Reusable script — analyzes web presence and scores leads |
| `enrich_emails.ps1` | Reusable script — searches Hunter.io for emails (API key included) |
| `README.md` | This summary |

### CSV Column Reference (26 columns)

| Column | Description |
|--------|-------------|
| Lead Score | 0–100 composite score |
| Lead Tier | Tier 1 (HOT) through Tier 4 (Low Priority) |
| Name | Restaurant name |
| Rating | Google Maps rating |
| Reviews | Number of Google reviews |
| Category | Cuisine type |
| Web Presence | None / Social Only / Cheap Builder / Has Website |
| Website | Original website URL |
| Website Domain | Extracted domain |
| Social Platform | Instagram, Facebook, etc. (if applicable) |
| Site Reachable | Yes / NO / N/A |
| Has SSL | Yes / No / N/A |
| Mobile Friendly | Yes / No / N/A |
| Uses Builder | Detected builder name (Elementor, Squarespace, etc.) |
| Load Time (ms) | Website response time in milliseconds |
| Address | Full street address |
| Neighborhood | Area in Lagos |
| Phone | Contact phone number |
| Google Maps URL | Direct link to Google Maps listing |
| Scoring Reasons | Human-readable explanation of the score |
| Pitch Strategy | Suggested sales pitch for this lead |
| Emails Found | All emails discovered (semicolon-separated) |
| Best Email | Highest-confidence email |
| Best Email Confidence | Hunter.io confidence score (0–100) |
| Email Pattern | Common email pattern for the domain |
| Email Search Status | Found / No emails / No website / Skipped |

---

## Next Steps

1. **Cold outreach** — Use the pitch strategies and emails/phones to contact Tier 1 leads
2. **Portfolio pieces** — Build a demo site for 1–2 top leads to show during the pitch
3. **Expand scraping** — Run the scripts on more Lagos areas or other Nigerian cities
4. **Re-run enrichment** — You have 34 Hunter.io searches remaining this month

---

*Generated: March 6, 2026*
