async function createStockAPI(stock)
{
    const response =
        await fetch(
            `${API_BASE}/Stock`,
            {
                method: "POST",

                headers:
                {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(stock)
            }
        );

    if (!response.ok)
    {
        throw new Error(
            "Failed to create stock"
        );
    }

    return await response.json();
}

/* async function updateStockAPI(stock)
{
    const response =
        await fetch(
            `${API_BASE}/Stock`,
            {
                method: "PUT",

                headers:
                {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(stock)
            }
        );

    if (!response.ok)
    {
        throw new Error(
            "Failed to update stock"
        );
    }

    return await response.json();
} */

async function getStockExchangeCodesAPI(isin)
{
    const response =
        await fetch(
            `${API_BASE}/StockExchangeStockCode/${isin}`
        );

    if (!response.ok)
    {
        throw new Error(
            "Failed to load stock exchange codes"
        );
    }

    return await response.json();
}