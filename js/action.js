// Run everything after DOM is loaded
document.addEventListener("DOMContentLoaded", function () {

    console.log("JS Loaded");

    // Load dropdown on page load
    loadStocks();
    
    // Add click event to button
    const button = document.getElementById("btnPrediction");

    if (!button) {
        console.error("btnPrediction not found in HTML");
        return;
    }

    button.addEventListener("click", async function () {

        const dropdown = document.getElementById("stockDropdown");

        if (!dropdown) {
            console.error("stockDropdown not found");
            return;
        }

        const isin = dropdown.value;

        if (!isin) {
            alert("Please select a stock");
            return;
        }

        try {
            // GET call using path parameter
            const response = await fetch(
                `http://127.0.0.1:8000/GetStockPrice/${isin}`
            );

            if (!response.ok) {
                throw new Error("API error");
            }

            const data = await response.json();

            // Display result
            document.getElementById("result").innerHTML =
                `ISIN: ${data.ISIN} <br><br>
                 Prediction Date: ${data.date} <br>
                 Predicted Price: ₹ ${data.price} <br><br>
                 Closing Date: ${data.close_date}<br>
                 Closing Price: ₹ ${data.close}<br><br>
                 Stop Loss:₹ ${data.StopLoss} <br>
                 Sector: ${data.Sector}`;

        } catch (error) {
            console.error("Prediction API error:", error);
            alert("Error fetching prediction");
        }
    });

    const button1 = document.getElementById("btnUpdate");
    
    if (!button1) {
        console.error("btnUpdate not found in HTML");
        return;
    }

    button1.addEventListener("click", async function () {
        try {
             const dropdown = document.getElementById("stockDropdown");

            if (!dropdown) {
                console.error("stockDropdown not found");
                return;
            }

            const isin = dropdown.value;

            if (!isin) {
                alert("Please select a stock");
                return;
            }
            const response = await fetch(`http://127.0.0.1:8000/update/${isin}`, {
                method: "GET"
            });

            if (!response.ok) {
                throw new Error("Failed to update stock data");
            }

            const data = await response.json();
            alert(data);
        } catch (error) {
            console.error("Error updating stock data:", error);
            alert("Error updating stock data");
        }
    }); 

    const button2 = document.getElementById("updateAllStocksButton");
    
    if (!button2) {
        console.error("updateAllStocksButton not found in HTML");
        return;
    }

    button2.addEventListener("click", async function () {
        const response = await fetch(`http://127.0.0.1:8000/update`, {
                method: "GET"
            });

            if (!response.ok) {
                throw new Error("Failed to update stocks data");
            }

            const data = await response.json();
            alert(data);
    }); 

});


// Function to load stocks in dropdown
async function loadStocks() {
    try {
        const response = await fetch("http://127.0.0.1:8000/StockCode");

        if (!response.ok) {
            throw new Error("Failed to load stock list");
        }

        const data = await response.json();

        const dropdown = document.getElementById("stockDropdown");

        if (!dropdown) {
            console.error("stockDropdown not found while loading");
            return;
        }

        dropdown.innerHTML = "<option value=''>Select a Stock</option>";

        data.forEach(stock => {
            const option = document.createElement("option");
            option.value = stock.ISIN;        // ID
            option.textContent = stock.StockName; // Description
            dropdown.appendChild(option);
        });

    } catch (error) {
        console.error("Error loading stocks:", error);
    }
}