/******************** Backend Service Calls *************************/
/* Constants */
const API_BASE = "http://127.0.0.1:8000";

/******************** Master Data Get Calls *************************/
async function getStocksAPI(isin = null)
{
    let url = `${API_BASE}/StockCode`;

    if (isin){
        url += `/${isin}`;
    }
    const response = await fetch(url);

    return await response.json();
}

async function getMacroEconomicSectorsAPI()
{
    const response =
        await fetch(
            `${API_BASE}/MacroEconomicSector`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Macro Economic Sectors"
        );
    }
    
    return await response.json();
}

async function getSectorsAPI(){
    const response =
        await fetch(
            `${API_BASE}/Sector`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Sectors"
        );
    }
    return await response.json();
}

async function getIndustriesAPI(){
    const response =
        await fetch(
            `${API_BASE}/Industry`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Industries"
        );
    }
    return await response.json();
}

async function getBasicIndustriesAPI(){
    const response =
        await fetch(
            `${API_BASE}/BasicIndustry`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Basic Industries"
        );
    }
    return await response.json();
}

async function getStockExchangeAPI(){
    const response =
        await fetch(
            `${API_BASE}/StockExchange`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Stock Exchanges"
        );
    }
    return await response.json();
}

async function getStockStatusAPI(){
    const response =
        await fetch(
            `${API_BASE}/StockStatus`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Stock Statuses"
        );
    }
    return await response.json();
}

async function getStockTradingStatusAPI(){
    const response =
        await fetch(
            `${API_BASE}/StockTradingStatus`
        );
    if (!response.ok)
    {
        throw new Error(
            "Failed to load Stock Trading Statuses"
        );
    }
    return await response.json();
}

/******************** Prediction and Update Calls *************************/
async function getPrediction(isin)
{
    const response =
        await fetch(
            `${API_BASE}/GetStockPrice/${isin}`
        );

    return await response.json();
}

/******************** Update Calls *************************/
async function updateStockAPI(isin)
{   
    const response =
        await fetch(
            `${API_BASE}/update/${isin}`
        );

    return await response.json();
}

async function updateAllStocksAPI()
{   alert("Updating all stocks. This may take a while. Please wait...");
    const response =
        await fetch(
            `${API_BASE}/update`
        );
    return await response.json();
}

/******************** Create Calls *************************/

async function createMacroEconomicSectorAPI(macroEconomicSectorName){
    try
    {   
        const response =
            await fetch(
                `${API_BASE}/MacroEconomicSector`,
                {
                    method: "POST",

                    headers:
                    {
                        "Content-Type":
                        "application/json"
                    },

                    body:
                    JSON.stringify(
                    {
                        Name: macroEconomicSectorName
                    })
                }
            );

        if (!response.ok)
        {   
            const errorText =
                await response.text();
            console.log(errorText);
            showToast(errorText,'info');
            throw new Error(
                "Create failed"
            );
        }
        else{
            showToast("Macro Economic Sector created successfully");
        }
    }
    catch(error){
        showToast(error,'error');
    }
}
async function createSectorAPI(sectorName, MacroEconumicsectorId){
    try
    {   
        const response =
            await fetch(
                `${API_BASE}/Sector`,
                {
                    method: "POST",

                    headers:
                    {
                        "Content-Type":
                        "application/json"
                    },

                    body:
                    JSON.stringify(
                    {
                        name: sectorName,
                        macroeconomicsectorid: parseInt(MacroEconumicsectorId)
                    })
                }
            );

        if (!response.ok)
        {   
            const errorText =
                await response.text();
            console.log(errorText);
            showToast(errorText,'info');
            throw new Error(
                "Create failed"
            );
        }
        else{
            showToast("Sector created successfully");
        }
    }
    catch(error){
        showToast(error,'error');
    }
}

async function createIndustryAPI(industryName, sectorId){
    try
    {   
        const response =
            await fetch(
                `${API_BASE}/Industry`,
                {
                    method: "POST",

                    headers:
                    {
                        "Content-Type":
                        "application/json"
                    },

                    body:
                    JSON.stringify(
                    {
                        name: industryName,
                        sectorid: parseInt(sectorId)
                    })
                }
            );

        if (!response.ok)
        {   
            const errorText =
                await response.text();
            console.log(errorText);
            showToast(errorText,'info');
            throw new Error(
                "Create failed"
            );
        }
        else{
            showToast("Industry created successfully");
        }
    }
    catch(error){
        showToast(error,'error');
    }
}

async function createBasicIndustryAPI(basicIndustryName, industryId){
    try
    {   
        const response =
            await fetch(
                `${API_BASE}/BasicIndustry`,
                {
                    method: "POST", 
                    headers:
                    {
                        "Content-Type":
                        "application/json"
                    },

                    body:
                    JSON.stringify(
                    {
                        name: basicIndustryName,
                        industryid: parseInt(industryId)
                    })
                }
            );

        if (!response.ok)
        {   
            const errorText =
                await response.text();
            console.log(errorText);
            showToast(errorText,'info');
            throw new Error(
                "Create failed"
            );
        }
        else{
            showToast("Basic Industry created successfully");
        }
    }
    catch(error){
        showToast(error,'error');
    }
}


/*************** Client Side View Loading API ***************/
async function loadViewAPI(viewName)
{
    const response =
        await fetch(
            `views/${viewName}.html`
        );
    return await response.text();
}
