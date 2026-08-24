async function loadView(viewName)
{
    try
    {
        console.log("Loading View:", viewName);
        const response =
            await fetch(
                `views/${viewName}.html`
            );

        const html =
            await response.text();

        document
            .getElementById("contentArea")
            .innerHTML = html;
        
        switch (viewName)
        {
            case "prediction":
                loadPredictionPage();
                break;
            case "data/create-sector":
                loadSectorMasterPage();
                break;
            case "data/update-prices":
                //loadSectorMasterPage();
                break;
            case "data/add-stock":
                loadAddStockPage();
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