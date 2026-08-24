var macroEconomicSectorData;
var sectorData;
var industryData;
var basicIndustryData;

async function loadStocksPage()
{

    showToast("Upload Daily Prices Page Loaded", "info");
    const button   = document.getElementById("updateAllStocksButton");

    button.onclick  = updateAllStocks;
}

async function updateAllStocks()
{
    try
    {
        const data = await updateAllStocksAPI();    
        showToast("All stocks updated successfully", "success");
     }  
    catch (error)
    {
        console.error("Error updating all stocks:", error);
        showToast("Error updating all stocks", "error");
    }
}




async function loadAddStockPage()
{
    showToast("Add Stock Page Loaded", "info");

    macroEconomicSectorData = await getMacroEconomicSectorsAPI();
    sectorData = await getSectorsAPI();
    industryData = await getIndustriesAPI()
    basicIndustryData = await getBasicIndustriesAPI();

/*    await loadMacroEconomicSectors();
    await loadSectors();
    await loadIndustry();
    await loadBasicIndustry(); */

    
    addDropDownValues( "ddlMacroEconomicSector", macroEconomicSectorData, "MacroEconomicSectorId", "Name" );
    addDropDownValues( "ddlSector", sectorData, "SectorId", "Name" );
    addDropDownValues( "ddlIndustry", industryData, "IndustryId", "Name" );
    addDropDownValues( "ddlBasicIndustry", basicIndustryData, "BasicIndustryId", "Name" );

    const button   = document.getElementById("addStockButton1");
    button.onclick = addStock;
}

async function addStock()
{
    const stockName = document.getElementById("txtStockName").value.trim(); 
    showToast(`Adding stock: ${stockName}`, "info");
}