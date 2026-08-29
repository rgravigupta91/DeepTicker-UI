async function loadStocksPage()
{   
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

    macroEconomicSectorData = await getMacroEconomicSectors();
    sectorData = await getSectors();
    industryData = await getIndustries()
    basicIndustryData = await getBasicIndustries();

    addDropDownValues( "ddlMacroEconomicSector", macroEconomicSectorData, "MacroEconomicSectorId", "Name" );
    addDropDownValues( "ddlSector", sectorData, "SectorId", "Name" );
    addDropDownValues( "ddlIndustry", industryData, "IndustryId", "Name" );
    addDropDownValues( "ddlBasicIndustry", basicIndustryData, "BasicIndustryId", "Name" );

    const button   = document.getElementById("btnSaveStock");
    button.onclick = addStock;
}

async function addStock()
{
    const stockName = document.getElementById("txtStockName").value.trim(); 
    showToast(`Adding stock: ${stockName}`, "info");
}