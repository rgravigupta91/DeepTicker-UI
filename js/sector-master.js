var macroEconomicSectorData;
var sectorData;
var industryData;
var basicIndustryData;

// Initialization: Load all the Contents which is required Since Start
async function loadSectorMasterPage()
{
    await loadMacroEconomicSectors();
    await loadSectors();
    await loadIndustry();
    await loadBasicIndustry();

    const button   = document.getElementById("btnAddMacroSector");
    const button1  = document.getElementById("btnAddSector");
    const button2  = document.getElementById("btnAddIndustry");
    const button3  = document.getElementById("btnAddBasicIndustry");

    const dd_macroEcSecforInd       = document.getElementById("ddlMacroSector2");
    const dd_macroEcSecforBasInd    = document.getElementById("ddlMacroSector3");
    const dd_sectorforBasInd        = document.getElementById("ddlSector1");

    button.onclick  = createMacroEconomicSector;
    button1.onclick = createSector;
    button2.onclick = createIndustry;
    button3.onclick = createBasicIndustry;

    dd_macroEcSecforInd.addEventListener('change', loadSectorsforIndustry);
    dd_macroEcSecforBasInd.addEventListener('change', loadSectorsforBasicIndustry);
    dd_sectorforBasInd.addEventListener('change', loadIndustryforBasicIndustry);
}

async function loadMacroEconomicSectors()
{
    try
    {
        macroEconomicSectorData = await getMacroEconomicSectorsAPI();

        const table = document.getElementById("macroSectorTable");

        table.innerHTML = "";
        
        addDropDownValues( "ddlMacroSector", macroEconomicSectorData, "MacroEconomicSectorId", "Name" );

        addDropDownValues( "ddlMacroSector2", macroEconomicSectorData, "MacroEconomicSectorId", "Name" );

        addDropDownValues( "ddlMacroSector3", macroEconomicSectorData, "MacroEconomicSectorId", "Name" );

        showToast(
            "Macro Economic Sectors Loaded",
            "success"
        );

        
        macroEconomicSectorData.forEach(item =>
        {
            table.innerHTML +=
            `
            <tr>
                <td>
                    ${item.MacroEconomicSectorId}
                </td>

                <td>
                    ${item.Name}
                </td>
            </tr>
            `;
        });
    }
    catch(error)
    {
        console.error(error);
        showToast(error,'error')
    }
    
}

async function loadSectors()
{   
    sectorData = await getSectorsAPI();
    
    addDropDownValues( "ddlSector", sectorData, "SectorId", "Name" );
    addDropDownValues( "ddlSector1", sectorData, "SectorId", "Name" );
    populateSectorTable(sectorData);
}

async function loadIndustry() {
    industryData = await getIndustriesAPI();
    addDropDownValues( "ddlIndustry", industryData, "IndustryId", "Name" );   
    populateIndustryTable(industryData);
}

async function loadBasicIndustry() {
    basicIndustryData = await getBasicIndustriesAPI();
    populateBasicIndustryTable(basicIndustryData);
}

async function loadSectorsforIndustry()
{
    loadCorrespondingSectors("ddlMacroSector2", "ddlSector");
}

async function loadSectorsforBasicIndustry()
{
    loadCorrespondingSectors("ddlMacroSector3", "ddlSector1");
}

async function loadIndustryforBasicIndustry(){
    loadCorrespondingIndustry("ddlSector1", "ddlIndustry");
}

async function createMacroEconomicSector()
{
    const name = document.getElementById("txtMacroSector").value.trim();
    if (!name)
    {
        showToast("Enter Macro EconomicSector Name", "error");
        return;
    }

    try
    {
        createMacroEconomicSectorAPI(name);
        document
            .getElementById(
                "txtMacroSector"
            ).value = "";

        await loadMacroEconomicSectors();

        showToast( "Created Successfully" );
    }
    catch(error)
    {
        console.error(error);
        showToast( "Create failed", 'error' );
    }
}

async function createSector(){
    sectorId = document.getElementById("ddlMacroSector").value;
    switch (sectorId) {
    case "":
        showToast('Please Select Macro Economin Sector','error');
        return;
    }

    sectorText = document.getElementById('txtSector').value.trim();
    if (!sectorText){
        showToast('Enter Sector Name', 'error');
        return
    }
    await createSectorAPI(sectorText, sectorId);
    await loadSectors();
}

async function createIndustry(){
    sectorId = document.getElementById("ddlSector").value;
    switch (sectorId) {
    case "":
        showToast('Please Select Sector','error');
        return;
    }
    industryText = document.getElementById('txtIndustry').value.trim();
    if (!industryText){
        showToast('Enter Industry Name', 'error');
        return
    }
    await createIndustryAPI(industryText, sectorId);
    await loadIndustry();
}

async function createBasicIndustry(){
    industryId = document.getElementById("ddlIndustry").value;
    switch (industryId) {
    case "":
        showToast('Please Select Industry','error');
        return;
    }
    basicIndustryText = document.getElementById("txtBasicIndustry").value.trim();
    if (!basicIndustryText){
        showToast('Enter Basic Industry Name', 'error');
        return
    }
    await createBasicIndustryAPI(basicIndustryText, industryId);
    await loadBasicIndustry();
}

function populateSectorTable(data)
{
    const tbody =
        document.getElementById(
            "tblSectorBody"
        );

    tbody.innerHTML = "";
    
    data.forEach(row =>
    {   
        const macroSector =
            macroEconomicSectorData.find(
                x =>
                x.MacroEconomicSectorId ===
                row.MacroEconomicSectorId
            );

        const macroSectorName =
            macroSector
                ? macroSector.Name
                : "";

        const tr =
            document.createElement("tr");

        tr.innerHTML = `
            <td>${row.SectorId}</td>
            <td>${row.Name}</td>
            <td>${macroSectorName}</td>
            <td>
                <button
                    class="btn btn-sm btn-warning">
                    Edit
                </button>

                <button
                    class="btn btn-sm btn-danger">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function populateIndustryTable(data)
{
    const tbody =
        document.getElementById(
            "tblIndustryBody"
        );

    tbody.innerHTML = "";

    data.forEach(row =>
    {
        const sector =
            sectorData.find(
                x =>
                    x.SectorId ===
                    row.SectorId
            );

        const sectorName =
            sector
                ? sector.Name
                : "";

        const macroSector =
            macroEconomicSectorData.find(
                x =>
                    x.MacroEconomicSectorId ===
                    sector?.MacroEconomicSectorId
            );

        const macroSectorName =
            macroSector
                ? macroSector.Name
                : "";

        const tr =
            document.createElement("tr");

        tr.innerHTML = `
            <td>${row.IndustryId}</td>
            <td>${row.Name}</td>
            <td>${sectorName}</td>
            <td>${macroSectorName}</td>
            <td>
                <button class="btn btn-sm btn-warning">
                    Edit
                </button>

                <button class="btn btn-sm btn-danger">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

function populateBasicIndustryTable(data)
{
    const tbody =
        document.getElementById(
            "tblBasicIndustryBody"
        );

    tbody.innerHTML = "";

    data.forEach(row =>
    {
        const industry =
            industryData.find(
                x =>
                    x.IndustryId ===
                    row.IndustryId
            );

        const industryName =
            industry
                ? industry.Name
                : "";

        const sector =
            sectorData.find(
                x =>
                    x.SectorId ===
                    industry?.SectorId
            );

        const sectorName =
            sector
                ? sector.Name
                : "";

        const macroSector =
            macroEconomicSectorData.find(
                x =>
                    x.MacroEconomicSectorId ===
                    sector?.MacroEconomicSectorId
            );

        const macroSectorName =
            macroSector
                ? macroSector.Name
                : "";

        const tr =
            document.createElement("tr");

        tr.innerHTML = `
            <td>${row.BasicIndustryId}</td>
            <td>${row.Name}</td>
            <td>${industryName}</td>
            <td>${sectorName}</td>
            <td>${macroSectorName}</td>
            <td>
                <button class="btn btn-sm btn-warning">
                    Edit
                </button>

                <button class="btn btn-sm btn-danger">
                    Delete
                </button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}