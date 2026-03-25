let milletData = [];

// Function to load data and display the list
async function loadData() {
    const response = await fetch('millets.json');
    const data = await response.json();
    milletData = data; // Store data for the chatbot to use
    
    const listContainer = document.getElementById('millet-list');
    if (listContainer) {
        listContainer.innerHTML = data.map(millet => `
            <div style="border-bottom: 1px solid #ccc; padding: 10px; margin-bottom: 10px;">
                <p><strong>Name:</strong> ${millet.name}</p>
                <p><strong>Price:</strong> ${millet.price} ₹</p>
                <p><strong>Location:</strong> ${millet.location}</p>
                <p><strong>Farmer:</strong> ${millet.farmer}</p>
            </div>
        `).join('');
    }
}

// Chatbot Function
function askChatbot() {
    const input = document.getElementById('userInput').value.toLowerCase();
    let reply = "Sorry, I couldn't find information on that millet.";
    
    milletData.forEach(millet => {
        if (input.includes(millet.name.toLowerCase())) {
            reply = `${millet.name} is available for ${millet.price} ₹ from ${millet.farmer} in ${millet.location}.`;
        }
    });
    
    document.getElementById('chatOutput').innerHTML = `<p><b>Bot:</b> ${reply}</p>`;
}

// Initialize
loadData();
     
         
