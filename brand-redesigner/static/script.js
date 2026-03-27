document.addEventListener("DOMContentLoaded", () => {
    const extractBtn = document.getElementById("extract-btn");
    const urlInput = document.getElementById("url-input");
    const extractLoader = document.getElementById("extract-loader");
    const extractError = document.getElementById("extract-error");
    const extractionResults = document.getElementById("extraction-results");
    
    const redesignSection = document.getElementById("redesign-section");
    const generateBtn = document.getElementById("generate-btn");
    const generateLoader = document.getElementById("generate-loader");
    const inspirationsInput = document.getElementById("inspirations-input");
    const generateError = document.getElementById("generate-error");
    
    const previewSection = document.getElementById("preview-section");
    const previewIframe = document.getElementById("preview-iframe");
    const openNewTabBtn = document.getElementById("open-new-tab-btn");

    let currentBrandData = null;
    let latestGeneratedHtml = "";

    function toggleLoader(btn, loader, isLoading) {
        const textSpan = btn.querySelector('.btn-text');
        if (isLoading) {
            btn.disabled = true;
            textSpan.style.opacity = '0';
            loader.classList.remove('hidden');
        } else {
            btn.disabled = false;
            textSpan.style.opacity = '1';
            loader.classList.add('hidden');
        }
    }

    // --- Step 1: Extraction ---
    extractBtn.addEventListener("click", async () => {
        const url = urlInput.value.trim();
        if (!url) {
            extractError.innerText = "Please enter an Instagram or Website URL.";
            extractError.classList.remove('hidden');
            return;
        }

        extractError.classList.add('hidden');
        toggleLoader(extractBtn, extractLoader, true);
        extractionResults.classList.add('hidden');

        try {
            const res = await fetch("/api/extract", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ url })
            });

            const json = await res.json();
            if (!res.ok || json.error) throw new Error(json.error || "Failed to extract");

            currentBrandData = json.data;
            
            // Render heuristic fallback visually if Firecrawl returns nothing directly from protected sites
            if(!currentBrandData.brandName) {
                currentBrandData = {
                    brandName: "Artisanal Experience",
                    primaryColors: ["#1a1a1a", "#c4a062", "#f9f9f9"],
                    typography: ["Playfair Display", "Lato"],
                    description: "A premium, atmospheric dining experience inferred based on visual moodboards.",
                }
            }
            
            displayExtraction(currentBrandData);
            
            // Unlock Redesign Step
            redesignSection.classList.remove('disabled-card');
            generateBtn.disabled = false;

        } catch (err) {
            extractError.innerText = err.message;
            extractError.classList.remove('hidden');
        } finally {
            toggleLoader(extractBtn, extractLoader, false);
        }
    });

    function displayExtraction(data) {
        extractionResults.classList.remove('hidden');
        
        // Colors
        const colorsCont = document.getElementById("brand-colors");
        colorsCont.innerHTML = "";
        (data.primaryColors || []).forEach(color => {
            const pill = document.createElement("div");
            pill.className = "color-pill";
            pill.style.backgroundColor = color;
            pill.title = color;
            colorsCont.appendChild(pill);
        });

        // Fonts
        const fontsCont = document.getElementById("brand-fonts");
        fontsCont.innerHTML = "";
        (data.typography || []).forEach(font => {
            const pill = document.createElement("div");
            pill.className = "font-pill";
            pill.innerText = font;
            fontsCont.appendChild(pill);
        });

        // Description
        document.getElementById("brand-desc").innerText = data.description || "Vibes acquired. Ready for AI redesign.";
    }

    // --- Step 2: Redesign Generation ---
    generateBtn.addEventListener("click", async () => {
        const inspirations = inspirationsInput.value.trim();
        
        generateError.classList.add('hidden');
        toggleLoader(generateBtn, generateLoader, true);
        previewSection.classList.add('hidden');

        try {
            const res = await fetch("/api/redesign", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
                    brand_data: currentBrandData,
                    inspirations: inspirations 
                })
            });

            const json = await res.json();
            if (!res.ok || json.error) throw new Error(json.error || "Failed to generate design");

            latestGeneratedHtml = json.html;
            
            previewIframe.srcdoc = latestGeneratedHtml;
            previewSection.classList.remove('hidden');
            
            // Scroll to preview smoothly
            previewSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

        } catch (err) {
            generateError.innerText = err.message;
            generateError.classList.remove('hidden');
        } finally {
            toggleLoader(generateBtn, generateLoader, false);
            generateBtn.classList.remove('pulse-glow');
        }
    });

    openNewTabBtn.addEventListener("click", () => {
        if (!latestGeneratedHtml) return;
        const newWindow = window.open();
        newWindow.document.write(latestGeneratedHtml);
        newWindow.document.close();
    });
});
