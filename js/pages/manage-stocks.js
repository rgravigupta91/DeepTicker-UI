var stockExchangeCodes = [];
var stock1 = null;

async function loadManageStocksPage()
{
    
    await loadExistingStocks();
    await setDropdownValues();
    setupStockEventListeners();
}

async function setDropdownValues()
{   
    const data = await getMacroEconomicSectors();
    addDropDownValues( "ddlExistingMacroEconomicSector", data, "MacroEconomicSectorId", "Name" );
    addDropDownValues( "ddlMacroEconomicSector", data, "MacroEconomicSectorId", "Name" );

    const data1 = await getSectorsAPI();
    addDropDownValues( "ddlExistingSector", data1, "SectorId", "Name" );
    addDropDownValues( "ddlSector", data1, "SectorId", "Name" );

    const data2 = await getIndustriesAPI();
    addDropDownValues( "ddlExistingIndustry", data2, "IndustryId", "Name" );  
    addDropDownValues( "ddlIndustry", data2, "IndustryId", "Name" );

    const data3 = await getBasicIndustriesAPI();
    addDropDownValues( "ddlExistingBasicIndustry", data3, "BasicIndustryId", "Name" );
    addDropDownValues( "ddlBasicIndustry", data3, "BasicIndustryId", "Name" );

    const data4 = await getStockStatusAPI();
    addDropDownValues( "ddlExistingStockStatus", data4, "StatusID", "Status" );
    addDropDownValues( "ddlStockStatus", data4, "StatusID", "Status" );

    const data5 = await getStockTradingStatusAPI();
    addDropDownValues( "ddlExistingTradingStatus", data5, "TradingStatusID", "TradingStatus" );
    addDropDownValues( "ddlTradingStatus", data5, "TradingStatusID", "TradingStatus" );

    const data6 = await getStockExchange()
    addDropDownValues("ddlNewStockExchange", data6, "CODE", "Name");
    //addDropDownValues("ddlExistingStockExchange", data6, "CODE", "Name");
}


function setupStockEventListeners()
{
    document
        .getElementById("btnAddStockExchange")
        .addEventListener(
            "click",
            addStockExchange
        );


    document
        .getElementById("btnSaveStock")
        .addEventListener(
            "click",
            createStock
        );


    document
        .getElementById("btnUpdateStock")
        .addEventListener(
            "click",
            updateStock
        );


    document
        .getElementById("ddlExistingStock")
        .addEventListener(
            "change",
            loadExistingStock
        );


    document
        .getElementById("ddlMacroEconomicSector")
        .addEventListener(
            "change",
            loadSectorsForStock
        );
    
    document
    .getElementById("ddlExistingMacroEconomicSector")
    .addEventListener(
        "change",
        loadSectorsForStock
    );


    /* document
        .getElementById("ddlSector")
        .addEventListener(
            "change",
            loadIndustriesForStock
        ); */


    /* document
        .getElementById("ddlIndustry")
        .addEventListener(
            "change",
            loadBasicIndustriesForStock
        ); */
}

function addStockExchange()
{
    const exchangeId =
        document
            .getElementById(
                "ddlNewStockExchange"
            )
            .value;

    const exchangeDropdown =
        document.getElementById(
            "ddlNewStockExchange"
        );

    const exchangeName =
        exchangeDropdown
            .selectedOptions[0]
            ?.text;

    const stockCode =
        document
            .getElementById(
                "txtNewStockCode"
            )
            .value
            .trim();


    if (!exchangeId)
    {
        showToast(
            "Please select Stock Exchange",
            "error"
        );

        return;
    }


    if (!stockCode)
    {
        showToast(
            "Please enter Stock Code",
            "error"
        );

        return;
    }


    stockExchangeCodes.push(
        {
            StockExchangeId:
                parseInt(exchangeId),

            StockExchange:
                exchangeName,

            StockCode:
                stockCode
        }
    );


    renderStockExchangeTable();


    document
        .getElementById(
            "txtNewStockCode"
        )
        .value = "";

    document
        .getElementById(
            "ddlNewStockExchange"
        )
        .value = "";
}

function addStockExchange()
{
    const exchangeId =
        document
            .getElementById(
                "ddlNewStockExchange"
            )
            .value;

    const exchangeDropdown =
        document.getElementById(
            "ddlNewStockExchange"
        );

    const exchangeName =
        exchangeDropdown
            .selectedOptions[0]
            ?.text;

    const stockCode =
        document
            .getElementById(
                "txtNewStockCode"
            )
            .value
            .trim();


    if (!exchangeId)
    {
        showToast(
            "Please select Stock Exchange",
            "error"
        );

        return;
    }


    if (!stockCode)
    {
        showToast(
            "Please enter Stock Code",
            "error"
        );

        return;
    }


    stockExchangeCodes.push(
        {
            StockExchangeId:
                parseInt(exchangeId),

            StockExchange:
                exchangeName,

            StockCode:
                stockCode
        }
    );


    renderStockExchangeTable();


    document
        .getElementById(
            "txtNewStockCode"
        )
        .value = "";

    document
        .getElementById(
            "ddlNewStockExchange"
        )
        .value = "";
}

function removeStockExchange(index)
{
    stockExchangeCodes.splice(
        index,
        1
    );

    renderStockExchangeTable();
}

async function createStock()
{
    try
    {
        const stock =
            collectNewStockData();


        if (!stock)
        {
            return;
        }


        await createStockAPI(stock);


        showToast(
            "Stock created successfully",
            "success"
        );


        clearNewStockForm();
    }
    catch(error)
    {
        console.error(error);

        showToast(
            "Failed to create stock",
            "error"
        );
    }
}

function collectNewStockData()
{
    const isin =
        document
            .getElementById("txtISIN")
            .value
            .trim();


    const name =
        document
            .getElementById("txtStockName")
            .value
            .trim();


    const listingDate =
        document
            .getElementById("txtListingDate")
            .value;


    if (!isin)
    {
        showToast(
            "Enter ISIN",
            "error"
        );

        return null;
    }


    if (!name)
    {
        showToast(
            "Enter Stock Name",
            "error"
        );

        return null;
    }


    if (stockExchangeCodes.length === 0)
    {
        showToast(
            "Add at least one Stock Exchange",
            "error"
        );

        return null;
    }


    return {

        ISIN: isin,

        Name: name,

        ListingDate: listingDate,

        MacroEconomicSectorId:
            parseInt(
                document
                    .getElementById(
                        "ddlMacroEconomicSector"
                    )
                    .value
            ),

        SectorId:
            parseInt(
                document
                    .getElementById(
                        "ddlSector"
                    )
                    .value
            ),

        IndustryId:
            parseInt(
                document
                    .getElementById(
                        "ddlIndustry"
                    )
                    .value
            ),

        BasicIndustryId:
            parseInt(
                document
                    .getElementById(
                        "ddlBasicIndustry"
                    )
                    .value
            ),

        TradingStatus:
            parseInt(
                document
                    .getElementById(
                        "ddlTradingStatus"
                    )
                    .value
            ),

        StockStatus:
            parseInt(
                document
                    .getElementById(
                        "ddlStockStatus"
                    )
                    .value
            ),

        StockExchangeCodes:
            stockExchangeCodes
    };
}

function clearNewStockForm()
{
    document.getElementById(
        "txtISIN"
    ).value = "";

    document.getElementById(
        "txtStockName"
    ).value = "";

    document.getElementById(
        "txtListingDate"
    ).value = "";


    document.getElementById(
        "ddlMacroEconomicSector"
    ).value = "";

    document.getElementById(
        "ddlSector"
    ).value = "";

    document.getElementById(
        "ddlIndustry"
    ).value = "";

    document.getElementById(
        "ddlBasicIndustry"
    ).value = "";


    document.getElementById(
        "ddlTradingStatus"
    ).value = "";

    document.getElementById(
        "ddlStockStatus"
    ).value = "";


    stockExchangeCodes = [];

    renderStockExchangeTable();
}

async function loadExistingStock()
{
    const isin =
        document
            .getElementById(
                "ddlExistingStock"
            )
            .value;


    if (!isin)
    {
        clearExistingStockForm();

        return;
    }


    try
    {
        const stock =
            await getStocks(isin);

        stock1 = stock[0];
        populateExistingStock(
            stock[0]
        );


        // await loadExistingStockExchangeCodes( isin );
    }
    catch(error)
    {
        console.error(error);

        showToast(
            "Failed to load stock",
            "error"
        );
    }
}

function populateExistingStock(stock)
{
    document.getElementById(
        "txtExistingISIN"
    ).value = stock.ISIN;

    document.getElementById(
        "txtExistingStockName"
    ).value = stock.StockName;

    const date =
    new Date(stock.ListingDate)
        .toISOString()
        .split("T")[0];
    document.getElementById(
        "txtExistingListingDate"
    ).value = date;


    document.getElementById(
        "ddlExistingMacroEconomicSector"
    ).value =
        stock.MacroEconomicSectorID;


    document.getElementById(
        "ddlExistingSector"
    ).value =
        stock.SectorId;


    document.getElementById(
        "ddlExistingIndustry"
    ).value =
        stock.IndustryId;


    document.getElementById(
        "ddlExistingBasicIndustry"
    ).value =
        stock.BasicIndustryID;


    document.getElementById(
        "ddlExistingTradingStatus"
    ).value =
        stock.trading_status;


    document.getElementById(
        "ddlExistingStockStatus"
    ).value =
        stock.stock_status;
}

/* async function loadExistingStockExchangeCodes(isin)
{
    const data =
        await getStockExchangeCodesAPI(
            isin
        );

    populateExistingExchangeTable(
        data
    );
} */

function populateExistingExchangeTable(data)
{
    const tbody =
        document.getElementById(
            "existingStockExchangeTableBody"
        );

    tbody.innerHTML = "";


    data.forEach(row =>
    {
        tbody.innerHTML += `
            <tr>

                <td>
                    ${row.StockExchange}
                </td>

                <td>
                    ${row.StockCode}
                </td>

                <td>
                    <button
                        type="button"
                        class="btn btn-sm btn-danger">

                        Remove

                    </button>
                </td>

            </tr>
        `;
    });
}

async function updateStock()
{   showToast("Update stock functionality is not implemented yet", "info");
    ISIN = document.getElementById("ddlExistingStock").value;
    StockName = document.getElementById("txtExistingStockName").value.trim();
    ListingDate = document.getElementById("txtExistingListingDate").value;
    MacroEconomicSectorID = document.getElementById("ddlExistingMacroEconomicSector").value;
    SectorId = document.getElementById("ddlExistingSector").value;
    IndustryId = document.getElementById("ddlExistingIndustry").value;
    BasicIndustryID = document.getElementById("ddlExistingBasicIndustry").value;
    trading_status = document.getElementById("ddlExistingTradingStatus").value;
    stock_status = document.getElementById("ddlExistingStockStatus").value;

    /*
    try
    {
        const stock =
            collectExistingStockData();


        if (!stock)
        {
            return;
        }


        await updateStockAPI(
            stock
        );


        showToast(
            "Stock updated successfully",
            "success"
        );
    }
    catch(error)
    {
        console.error(error);

        showToast(
            "Failed to update stock",
            "error"
        );
    }*/
} 

async function loadSectorsForStock()
{   alert("Load Sectors for Stock functionality is not implemented yet");
    loadCorrespondingSectors("ddlExistingMacroEconomicSector", "ddlExistingSector");
}

/* async function loadIndustriesForStock()
{
    const sectorId =
        document
            .getElementById(
                "ddlSector"
            )
            .value;

    if (!sectorId)
    {
        return;
    }

    // Load industries
} */

async function loadExistingStocks()
{
    try
    {
        const data =
            await getStocks();
        addDropDownValues(
            "ddlExistingStock",
            data,
            "ISIN",
            "StockName"
        );
    }
    catch(error)
    {
        console.error(error);

        showToast(
            "Failed to load stocks",
            "error"
        );
    }
}