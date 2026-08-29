var stockExchangeData       = null;

var macroEconomicSectorData = null;
var sectorData              = null; 
var industryData            = null;
var basicIndustryData       = null;

var stocksData              = null;
var stockStatusData         = null;
var stockTradingStatusData  = null;

async function getStocks(isin = null)
{
    if (isin)
    {
        return await getStocksAPI(isin);
    }

    if (stocksData === null)
    {
        stocksData =
            await getStocksAPI();
    }

    return stocksData;
}

async function getMacroEconomicSectors()
{
    if (macroEconomicSectorData === null)
    {
        macroEconomicSectorData = await getMacroEconomicSectorsAPI();
    }

    return macroEconomicSectorData;
}

async function getSectors()
{
    if (sectorData === null)
    {
        sectorData = await getSectorsAPI();
    }

    return sectorData;
}

async function getIndustries()
{
    if (industryData === null)
    {
        industryData = await getIndustriesAPI();
    }

    return industryData;
}

async function getBasicIndustries()
{
    if (basicIndustryData === null)
    {
        basicIndustryData = await getBasicIndustriesAPI();
    }

    return basicIndustryData;
}

async function getStockExchange()
{
    if (stockExchangeData === null)
    {
        stockExchangeData = await getStockExchangeAPI();
    }
    return stockExchangeData;
}

async function getStockStatus()
{
    if (stockStatusData === null)
    {
        stockStatusData = await getStockStatusAPI();
    }
    return stockStatusData;
}

async function getStockTradingStatus()
{
    if (stockTradingStatusData === null)
    {
        stockTradingStatusData = await getStockTradingStatusAPI();
    }
    return stockTradingStatusData;
}