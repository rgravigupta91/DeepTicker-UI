async function loadPredictionPage()
{
    await loadStocks();

    document
        .getElementById("btnPrediction")
        .addEventListener(
            "click",
            predictStock
        );

    document
        .getElementById("btnUpdate")
        .addEventListener(
            "click",
            updateSelectedStock
        );
}

async function loadStocks()
{
    try
    {
        const data = await getStocks();
        addDropDownValues( "stockDropdown", data, "ISIN", "StockName" );
    }
    catch(error)
    {
        console.error(error);
    }
}

async function predictStock()
{
    const isin =
        document.getElementById(
            "stockDropdown"
        ).value;

    if (!isin)
    {
        alert(
            "Please select a stock"
        );
        return;
    }

    const data =
        await getPrediction(
            isin
        );

    document
        .getElementById("result")
        .innerHTML =
        `
        <b>ISIN:</b> ${data.ISIN}<br><br>

        <b>Prediction Date:</b>
        ${data.date}<br>

        <b>Predicted Price:</b>
        ₹ ${data.price}<br><br>

        <b>Close Date:</b>
        ${data.close_date}<br>

        <b>Close Price:</b>
        ₹ ${data.close}<br><br>

        <b>Stop Loss:</b>
        ₹ ${data.StopLoss}<br>

        <b>Sector:</b>
        ${data.Sector}
        `;
}

async function updateSelectedStock()
{
    const isin =
        document.getElementById(
            "stockDropdown"
        ).value;

    if (!isin)
    {
        alert(
            "Please select a stock"
        );
        return;
    }

    await updateStock(
        isin
    );

    showToast("Stock Updated");
}