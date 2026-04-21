document.addEventListener('DOMContentLoaded', () => {
    const citySelect = document.getElementById('city-select');
    const resultsGrid = document.getElementById('results-grid');
    const statusMessage = document.getElementById('status-message');

    // Hardcoded centers data
    // Hardcoded centers data
    const centersData = [
        { "id": 1, "name": "Eco-Friendly Recyclers", "city": "Delhi", "address": "Okhla Industrial Estate", "contact": "+91 11 2345 6789", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 06:00 PM" },
        { "id": 2, "name": "Green Earth Dismantlers", "city": "Mumbai", "address": "Dharavi Industrial Area", "contact": "+91 22 9876 5432", "type": "Authorized Dismantler", "operating_hours": "10:00 AM - 07:00 PM" },
        { "id": 3, "name": "Tech Trashed Solution", "city": "Bangalore", "address": "Whitefield Main Road", "contact": "+91 80 1234 5678", "type": "Collection Center", "operating_hours": "09:30 AM - 05:30 PM" },
        { "id": 4, "name": "Clean Bytes India", "city": "Delhi", "address": "Rohini Sector 11", "contact": "+91 11 8765 4321", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 06:00 PM" },
        { "id": 5, "name": "Oceanic E-Waste Hub", "city": "Mumbai", "address": "Andheri East", "contact": "+91 22 5555 4444", "type": "Collection Center", "operating_hours": "10:00 AM - 08:00 PM" },
        { "id": 6, "name": "Silicon Valley Disposal", "city": "Bangalore", "address": "Electronic City", "contact": "+91 80 9999 8888", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 05:00 PM" },
        { "id": 7, "name": "Heritage E-Waste", "city": "Kolkata", "address": "Salt Lake Sector V", "contact": "+91 33 2222 3333", "type": "Authorized Dismantler", "operating_hours": "10:00 AM - 06:00 PM" },
        { "id": 8, "name": "Sunrise Recycling", "city": "Chennai", "address": "Ambattur Industrial Estate", "contact": "+91 44 4444 5555", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 06:00 PM" },
        { "id": 9, "name": "Deccan E-Scrap", "city": "Hyderabad", "address": "HITEC City", "contact": "+91 40 6666 7777", "type": "Collection Center", "operating_hours": "10:00 AM - 07:00 PM" },
        { "id": 10, "name": "Pune Green Tech", "city": "Pune", "address": "Hinjewadi IT Park", "contact": "+91 20 4444 2222", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 06:00 PM" },
        { "id": 11, "name": "Ahmedabad E-Waste", "city": "Ahmedabad", "address": "GIDC Naroda", "contact": "+91 79 5555 6666", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 07:00 PM" },
        { "id": 12, "name": "Jaipur Pink Eco", "city": "Jaipur", "address": "Sitapura Industrial Area", "contact": "+91 141 9999 0000", "type": "Authorized Dismantler", "operating_hours": "09:00 AM - 06:00 PM" },
        { "id": 13, "name": "Surat Diamond Eco", "city": "Surat", "address": "Sachin GIDC", "contact": "+91 261 4444 8888", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 06:00 PM" },
        { "id": 14, "name": "Lucknow Nawabi Green", "city": "Lucknow", "address": "Chinhat Industrial Estate", "contact": "+91 522 7777 6666", "type": "Authorized Dismantler", "operating_hours": "10:00 AM - 06:00 PM" },
        { "id": 15, "name": "Indore Clean Scraps", "city": "Indore", "address": "Pithampur Industrial Area", "contact": "+91 731 5555 0000", "type": "Authorized Recycler", "operating_hours": "09:00 AM - 06:00 PM" }
    ];

    // Eco-Impact Data
    const impactData = {
        "smartphone": { co2: "25kg", metals: "Gold, Silver, Platinum", tip: "Factory reset and remove SIM card before handover." },
        "laptop": { co2: "120kg", metals: "Copper, Aluminum, Gold", tip: "Hard drive wiping is essential for data security." },
        "tablet": { co2: "60kg", metals: "Cobalt, Aluminum, Nickel", tip: "Sign out of cloud accounts and unpair accessories." },
        "battery": { co2: "2kg", metals: "Lithium, Cobalt, Nickel", tip: "Tape the terminals to prevent short circuits." },
        "tv": { co2: "350kg", metals: "Copper, Glass, Aluminum", tip: "Handle carefully to avoid breaking the mercury-containing screen." }
    };

    // UI Elements for Unique Feature
    const deviceSelect = document.getElementById('device-select');
    const impactDisplay = document.getElementById('impact-display');

    // Initial load
    filterAndDisplay('All');
    if (deviceSelect) updateImpact(deviceSelect.value);

    // Event listeners
    citySelect.addEventListener('change', (e) => filterAndDisplay(e.target.value));
    deviceSelect?.addEventListener('change', (e) => updateImpact(e.target.value));

    function updateImpact(device) {
        const data = impactData[device];
        if (!data || !impactDisplay) return;

        impactDisplay.innerHTML = `
            <div class="impact-card-compact">
                <div class="impact-suggestion">
                    <i class="fa-solid fa-wand-magic-sparkles"></i>
                    <p>${data.tip}</p>
                </div>
                <div class="impact-mini-stats">
                    <div class="mini-stat">
                        <span class="mini-label">Saves</span>
                        <span class="mini-value">${data.co2} CO₂</span>
                    </div>
                    <div class="mini-stat">
                        <span class="mini-label">Recovers</span>
                        <span class="mini-value">${data.metals.split(',')[0]} & more</span>
                    </div>
                </div>
            </div>
        `;
    }

    function filterAndDisplay(city) {
        statusMessage.textContent = city === 'All' ? 'Showing all collection centers...' : `Showing centers in ${city}...`;

        // Simulate a tiny delay for that "premium" feel
        resultsGrid.innerHTML = `
            <div style="text-align: center; grid-column: 1/-1; padding: 4rem;">
                <i class="fa-solid fa-circle-notch fa-spin fa-3x" style="color: var(--primary); opacity: 0.8;"></i>
            </div>
        `;

        setTimeout(() => {
            const filtered = city === 'All' 
                ? centersData 
                : centersData.filter(c => c.city.toLowerCase() === city.toLowerCase());
            
            displayResults(filtered);
        }, 300);
    }

    function displayResults(centers) {
        if (!centers || centers.length === 0) {
            resultsGrid.innerHTML = `
                <div class="no-results">
                    <i class="fa-solid fa-map-location-dot no-results-icon"></i>
                    <h3>No Centers Found</h3>
                    <p>We couldn't find any authorized centers in this location yet.</p>
                </div>
            `;
            return;
        }

        resultsGrid.innerHTML = '';
        
        centers.forEach((center, index) => {
            const card = document.createElement('div');
            card.className = 'center-card';
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="card-header">
                    <span class="center-type">${center.type}</span>
                    <i class="fa-solid fa-shield-check" style="color: var(--primary);" title="Authorized"></i>
                </div>
                <h3 class="center-name">${center.name}</h3>
                
                <div class="info-item">
                    <i class="fa-solid fa-location-dot info-icon"></i>
                    <span>${center.address}, <strong>${center.city}</strong></span>
                </div>
                
                <div class="info-item">
                    <i class="fa-solid fa-phone info-icon"></i>
                    <span>${center.contact}</span>
                </div>
                
                <div class="info-item">
                    <i class="fa-solid fa-clock info-icon"></i>
                    <span>${center.operating_hours}</span>
                </div>
                
                <a href="tel:${center.contact.replace(/\s/g, '')}" class="contact-btn">
                    <i class="fa-solid fa-phone-flip" style="margin-right: 0.5rem;"></i> Call Center
                </a>
            `;
            
            resultsGrid.appendChild(card);
        });
    }
});
