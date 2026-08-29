const VIEW_NAME = {
    DASHBOARD: "dashboard",
    PREDICTION: "prediction",
    DATA_CREATE_SECTOR: "data/create-sector"
}
async function loadView(viewName)
{
    try
    {
        html = await loadViewAPI(viewName);
        document
            .getElementById("contentArea")
            .innerHTML = html;
        switch (viewName)
        {
            case VIEW_NAME.DASHBOARD:
                //loadDashboardPage();
                break;
            case VIEW_NAME.PREDICTION:
                loadPredictionPage();
                break;
            case VIEW_NAME.DATA_CREATE_SECTOR:
                loadSectorMasterPage();
                break;
            case "data/update-prices":
                loadStocksPage();
                break;
            case "data/add-stock":
                loadAddStockPage();
                break;
            case "data/manage-stocks":
                loadManageStocksPage();
                break;
        }
    }
    catch(error)
    {
        console.error(error);
        showToast(error);
    }
}

function toggleSidebar()
{
    document
        .getElementById("sidebar")
        .classList
        .toggle("collapsed");

    document
        .getElementById("dataSubMenu")
        .classList
        .remove("show");
}

function toggleDataMenu()
{
    document
        .getElementById("dataSubMenu")
        .classList
        .toggle("show");
}

loadView("dashboard");