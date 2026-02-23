// ==========================
// AQUATRACE FULL SCRIPT
// ==========================

// --------------------------
// Product Database
// --------------------------
let data = {
    "F001": {
        species: "Tilapia",
        hatchery: "Blue Farm Hatchery",
        feed: "Certified Organic Plant-Based Feed",
        harvest: "12 Feb 2026",
        farming: "Freshwater pond aquaculture using eco-balanced biofloc system with continuous oxygen monitoring.",
        waterQuality: "pH 7.2 | Temperature 27°C | Dissolved Oxygen 6.5 mg/L",
        sustainability: "Low carbon footprint farming with zero chemical antibiotics and responsible waste management.",
        certification: "Marine Stewardship Council (MSC) Certified",
        nutrition: "Rich in protein, Omega-3 fatty acids, Vitamin B12 and Selenium. Supports muscle growth and heart health."
    },

    "F002": {
        species: "Atlantic Salmon",
        hatchery: "Ocean Fresh Farms",
        feed: "High Protein Marine Feed",
        harvest: "05 Jan 2026",
        farming: "Cold-water offshore cage farming monitored with smart IoT water sensors.",
        waterQuality: "pH 7.8 | Temperature 14°C | Dissolved Oxygen 8 mg/L",
        sustainability: "Sustainably sourced feed, minimal environmental discharge, and eco-safe harvesting techniques.",
        certification: "Aquaculture Stewardship Council (ASC) Approved",
        nutrition: "High Omega-3 content, improves brain function and cardiovascular health."
    }
};

// --------------------------
// Show Details Function
// --------------------------
function showDetails(idValue = null) {

    const id = idValue || document.getElementById("productId").value.trim();
    const result = document.getElementById("result");

    if (data[id]) {

        result.innerHTML = `
            <div style="
                background: rgba(0,0,60,0.85);
                padding: 25px;
                border-radius: 15px;
                margin-top: 20px;
                color: white;
                box-shadow: 0 0 25px rgba(0,150,255,0.5);
                text-align:left;
            ">
                <h2 style="text-align:center; color:#00cfff;">
                    ${data[id].species}
                </h2>

                <p><strong>Hatchery:</strong> ${data[id].hatchery}</p>
                <p><strong>Feed Type:</strong> ${data[id].feed}</p>
                <p><strong>Harvest Date:</strong> ${data[id].harvest}</p>

                <hr>

                <p><strong>Farming Method:</strong><br>
                ${data[id].farming}</p>

                <p><strong>Water Quality Parameters:</strong><br>
                ${data[id].waterQuality}</p>

                <p><strong>Sustainability Practices:</strong><br>
                ${data[id].sustainability}</p>

                <p><strong>Certification:</strong>
                ${data[id].certification}</p>

                <p><strong>Nutritional Benefits:</strong><br>
                ${data[id].nutrition}</p>
            </div>
        `;

    } else {
        result.innerHTML = `
            <h3 style="color:white; margin-top:20px;">
                Product not found.
            </h3>
        `;
    }
}

// ==========================
// QR CODE SCANNER SECTION
// ==========================

let html5QrCode;

// Start Scanner
function startScanner() {

    html5QrCode = new Html5Qrcode("reader");

    const config = {
        fps: 10,
        qrbox: { width: 250, height: 250 }
    };

    html5QrCode.start(
        { facingMode: "environment" }, // Back camera
        config,

        // On Success
        (decodedText) => {
            document.getElementById("productId").value = decodedText;
            showDetails(decodedText);
            stopScanner();
        },

        // On Error (ignored quietly)
        (errorMessage) => {
            // Do nothing
        }

    ).catch(err => {
        alert("Camera failed to start. Please allow camera permission.");
        console.log(err);
    });
}

// Stop Scanner
function stopScanner() {
    if (html5QrCode) {
        html5QrCode.stop().then(() => {
            console.log("Scanner stopped.");
        }).catch(err => {
            console.log("Error stopping scanner.");
        });
    }
}