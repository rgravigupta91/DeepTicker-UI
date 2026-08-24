// Run after page loads
document.addEventListener("DOMContentLoaded", function () {
    alert("DOM Loaded");
    const btnUpdate1 =
        document.getElementById("btnUpdate");
    console.log(
        "btnUpdate:"
    );

    if (btnUpdate1) { alert("btnUpdate found"); }

    //console.log("JS Loaded");
    console.log("JS Loaded1");

    // Load dropdown
    loadStocks();

    // ======================================
    // Prediction Button
    // ======================================
    const btnPrediction =
        document.getElementById("btnPrediction");

    if (btnPrediction) {

        btnPrediction.addEventListener(
            "click",
            async function () {

                console.log("Prediction Clicked");

                const dropdown =
                    document.getElementById(
                        "stockDropdown"
                    );

                if (!dropdown) {
                    console.error(
                        "stockDropdown not found"
                    );
                    return;
                }

                const isin =
                    dropdown.value;

                if (!isin) {
                    alert(
                        "Please select a stock"
                    );
                    return;
                }

                try {

                    const response =
                        await fetch(
                            `http://127.0.0.1:8000/GetStockPrice/${isin}`
                        );

                    if (!response.ok) {
                        throw new Error(
                            "Prediction API error"
                        );
                    }

                    const data =
                        await response.json();

                    document.getElementById(
                        "result"
                    ).innerHTML = `
                        <strong>ISIN:</strong> ${data.ISIN}<br><br>

                        <strong>Prediction Date:</strong> ${data.date}<br>
                        <strong>Predicted Price:</strong> ₹ ${data.price}<br><br>

                        <strong>Closing Date:</strong> ${data.close_date}<br>
                        <strong>Closing Price:</strong> ₹ ${data.close}<br><br>

                        <strong>Stop Loss:</strong> ₹ ${data.StopLoss}<br>
                        <strong>Sector:</strong> ${data.Sector}
                    `;

                } catch (error) {

                    console.error(
                        "Prediction API error:",
                        error
                    );

                    alert(
                        "Error fetching prediction"
                    );
                }
            }
        );

    } else {

        console.error(
            "btnPrediction not found"
        );
    }


    // ======================================
    // Update Stock Button
    // ======================================
    const btnUpdate =
        document.getElementById("btnUpdate");

    console.log(
        "btnUpdate:",
        btnUpdate
    );

    if (btnUpdate) {

        btnUpdate.addEventListener(
            "click",
            async function () {

                alert("Triggered");

                const dropdown =
                    document.getElementById(
                        "stockDropdown"
                    );

                if (!dropdown) {
                    console.error(
                        "stockDropdown not found"
                    );
                    return;
                }

                const isin =
                    dropdown.value;

                if (!isin) {
                    alert(
                        "Please select a stock"
                    );
                    return;
                }

                try {

                    const response =
                        await fetch(
                            `http://127.0.0.1:8000/update/${isin}`,
                            {
                                method: "GET"
                            }
                        );

                    if (!response.ok) {
                        throw new Error(
                            "Failed to update stock data"
                        );
                    }

                    const data =
                        await response.json();

                    console.log(
                        "Update Response:",
                        data
                    );

                    alert(
                        JSON.stringify(
                            data
                        )
                    );

                } catch (error) {

                    console.error(
                        "Update API error:",
                        error
                    );

                    alert(
                        "Error updating stock data"
                    );
                }
            }
        );

    } else {

        console.error(
            "btnUpdate not found"
        );
    }

});


// ======================================
// Load Dropdown Stocks
// ======================================
async function loadStocks() {

    try {

        const response =
            await fetch(
                "http://127.0.0.1:8000/StockCode"
            );

        if (!response.ok) {
            throw new Error(
                "Failed to load stock list"
            );
        }

        const data =
            await response.json();

        const dropdown =
            document.getElementById(
                "stockDropdown"
            );

        if (!dropdown) {
            console.error(
                "stockDropdown not found"
            );
            return;
        }

        dropdown.innerHTML =
            "<option value=''>Select a Stock</option>";

        data.forEach(stock => {

            const option =
                document.createElement(
                    "option"
                );

            option.value =
                stock.ISIN;

            option.textContent =
                stock.StockName;

            dropdown.appendChild(
                option
            );
        });

    } catch (error) {

        console.error(
            "Error loading stocks:",
            error
        );
    }
}