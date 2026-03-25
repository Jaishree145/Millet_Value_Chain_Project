let milletData = [];

// load data
function loadData() {
    fetch('millets.json')
    .then(res => res.json())
    .then(data => {
        milletData = data.millets;

        let output = "";

        milletData.forEach(millet => {

            // simulate real-time price
            let livePrice = millet.price + Math.floor(Math.random() * 10);

            output += `
            <p>
            <b>Name:</b> ${millet.name} <br>
            <b>Price:</b> ${livePrice} ₹ <br>
            <b>Location:</b> ${millet.location} <br>
            <b>Farmer:</b> ${millet.farmer}
            </p>
            <hr>
            `;
        });

        document.getElementById("output").innerHTML = output;
    });
}

// chatbot
function chat() {
    let input = document.getElementById("userInput").value.toLowerCase();
    let reply = "Sorry, not found";

    milletData.forEach(millet => {
        if (input.includes(millet.name.toLowerCase())) {
            reply = `${millet.name} price is ₹${millet.price}`;
        }
    });

    document.getElementById("chatOutput").innerHTML +=
        `<p><b>You:</b> ${input}</p>
         <p><b>Bot:</b> ${reply}</p>`;
}

// refresh every 3 seconds
setInterval(loadData, 3000);

// first load
loadData();node