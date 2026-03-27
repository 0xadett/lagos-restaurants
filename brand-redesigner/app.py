import os
import json
import time
import requests
from flask import Flask, request, jsonify, send_from_directory
from dotenv import load_dotenv
import google.generativeai as genai

load_dotenv()

app = Flask(__name__, static_folder="static", static_url_path="")

FIRECRAWL_API_KEY = os.getenv("FIRECRAWL_API_KEY")
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")

if GEMINI_API_KEY:
    genai.configure(api_key=GEMINI_API_KEY)

@app.route("/")
def index():
    return send_from_directory("static", "index.html")

@app.route("/api/extract", methods=["POST"])
def extract_brand():
    data = request.json
    url = data.get("url")
    
    if not url:
        return jsonify({"error": "URL is required"}), 400
        
    print(f"Extracting brand details from: {url}")
    
    # Check if this is an Instagram URL
    if "instagram.com" in url.lower():
        APIFY_API_TOKEN = os.getenv("APIFY_API_TOKEN")
        if not APIFY_API_TOKEN or APIFY_API_TOKEN == "your_apify_token_here_if_using_apify":
            return jsonify({
                "error": "Instagram actively blocks standard scrapers like Firecrawl. Please add your APIFY_API_TOKEN to the .env file to extract data from Instagram, or choose a different website.",
                "hint": "apify"
            }), 400
            
        print("Instagram URL detected. Using Apify Instagram Scraper...")
        
        # Determine if it's a profile or a post URL
        if "/p/" in url or "/reel/" in url:
            # We use a post scraper or just a generic instagram scraper
            actor_id = "apify~instagram-scraper" 
            payload = {"directUrls": [url]}
        else:
            actor_id = "apify~instagram-profile-scraper"
            username = url.rstrip("/").split("/")[-1]
            payload = {"usernames": [username]}
            
        headers = {"Content-Type": "application/json"}
        apify_url = f"https://api.apify.com/v2/acts/{actor_id}/run-sync-get-dataset-items?token={APIFY_API_TOKEN}"
        
        try:
            apify_res = requests.post(apify_url, json=payload, headers=headers, timeout=120)  # Wait up to 2 mins
            
            if apify_res.status_code in [200, 201]:
                dataset = apify_res.json()
                # Parse data
                if dataset and len(dataset) > 0:
                    item = dataset[0]
                    # Convert to our schema
                    extracted_data = {
                        "brandName": item.get("fullName", item.get("ownerFullName", "Unknown Brand")),
                        "brandLanguage": item.get("biography", item.get("caption", "")),
                        "primaryColors": ["#000000", "#ffffff"], # Cannot easily extract colors from Apify directly yet
                        "typography": ["Outfit", "Inter"],
                        "targetAudience": "Instagram followers",
                        "description": item.get("biography", item.get("caption", "Extracted text from Instagram.")),
                        "imageUrls": [item.get("profilePicUrl", item.get("displayUrl", ""))]
                    }
                    return jsonify({"success": True, "data": extracted_data})
                else:
                    return jsonify({"error": "Apify ran successfully but returned no data.", "hint": "apify"}), 400
            else:
                return jsonify({"error": f"Apify error: {apify_res.text}", "hint": "apify"}), apify_res.status_code
                
        except Exception as e:
            return jsonify({"error": f"Apify request failed: {str(e)}", "hint": "apify"}), 500

    # Otherwise, we use Firecrawl for extraction
    if not FIRECRAWL_API_KEY:
        return jsonify({"error": "Firecrawl API Key is missing in .env"}), 500
        
    headers = {
        "Authorization": f"Bearer {FIRECRAWL_API_KEY}",
        "Content-Type": "application/json"
    }
    
    payload = {
        "url": url,
        "formats": ["extract"],
        "extract": {
            "schema": {
                "type": "object",
                "properties": {
                    "brandName": {"type": "string"},
                    "brandLanguage": {"type": "string"},
                    "primaryColors": {"type": "array", "items": {"type": "string"}},
                    "typography": {"type": "array", "items": {"type": "string"}},
                    "targetAudience": {"type": "string"},
                    "description": {"type": "string"},
                    "imageUrls": {"type": "array", "items": {"type": "string"}}
                }
            }
        }
    }
    
    try:
        response = requests.post("https://api.firecrawl.dev/v1/scrape", json=payload, headers=headers)
        if response.status_code == 200:
            result = response.json()
            extracted_data = result.get("data", {}).get("extract", {})
            
            if not extracted_data or "brandName" not in extracted_data:
                return jsonify({
                    "success": True, 
                    "data": {
                        "brandName": "Generated Demo (Firecrawl couldn't see the page)",
                        "primaryColors": ["#1a1a1b", "#e63946", "#f1faee"],
                        "typography": ["Outfit", "Inter"],
                        "description": "Fallback brand identity instantiated due to blocked scraper."
                    },
                    "warning": "Extraction payload was limited. You may need to use a different source."
                })
                
            return jsonify({"success": True, "data": extracted_data})
        else:
            # If Firecrawl fails, return our own custom warning gracefully
            error_data = response.json()
            error_msg = error_data.get("error", response.text)
            
            if "we do not support this site" in error_msg.lower():
                return jsonify({
                    "success": True, 
                    "data": {
                        "brandName": "Fallback Brand (Firecrawl Blocked)",
                        "primaryColors": ["#1a1a1b", "#e63946", "#f1faee", "#0d0f17"],
                        "typography": ["Outfit", "Inter"],
                        "description": f"Firecrawl specifically blocks this site. AI Fallback initiated. Error: {error_msg}"
                    },
                    "warning": True
                }), 200

            return jsonify({"error": f"Firecrawl error: {error_msg}"}), response.status_code
            
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route("/api/redesign", methods=["POST"])
def redesign_website():
    data = request.json
    brand_data = data.get("brand_data", {})
    inspirations = data.get("inspirations", "")
    
    if not GEMINI_API_KEY:
        return jsonify({"error": "Gemini API Key is missing in .env"}), 500
        
    try:
        model = genai.GenerativeModel("gemini-1.5-pro")
        
        prompt = f"""
        You are an expert UI/UX designer and web developer. Create a sleek, modern, premium single-page website design 
        for a restaurant using HTML, CSS (Vanilla), and internal JS based on the following brand identity:
        
        Brand Information:
        {json.dumps(brand_data, indent=2)}
        
        Client Inspirations/Requirements:
        {inspirations}
        
        Requirements:
        1. Return ONLY valid, complete HTML code (with internal CSS in <style> and JS in <script>).
        2. Use a vibrant, dynamic design with high-end glassmorphism, micro-animations, and smooth gradients.
        3. Do NOT include markdown codeblocks (e.g., ```html or ```). Just output the raw HTML string starting with <!DOCTYPE html>.
        4. Include a hero section, menu preview, about us, and contact/reservation section.
        5. Use Google Fonts that fit the brand typography if provided, or 'Outfit' and 'Inter' as defaults.
        6. Create placeholder image blocks (using CSS styling matching the brand colors) if actual URLs fail.
        """
        
        response = model.generate_content(prompt)
        html_content = response.text
        
        # Clean up possible markdown wrappers
        if html_content.startswith("```html"):
            html_content = html_content[7:]
        if html_content.endswith("```"):
            html_content = html_content[:-3]
            
        return jsonify({"success": True, "html": html_content.strip()})
        
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    print("Starting Brand Redesigner on http://localhost:5000")
    app.run(debug=True, port=5000)
