function addDropDownValues(
    elementId,
    data,
    valueField,
    textField
) {

    const dropdown =
        document.getElementById(elementId);

    dropdown.innerHTML =
        "<option value=''>Select an option</option>";

    data.forEach(item => {

        const option =
            document.createElement("option");

        option.value =
            item[valueField];

        option.textContent =
            item[textField];

        dropdown.appendChild(option);
    });
}

function showToast(
    message,
    type = "success",
    duration = 3000
) {

    const container =
        document.getElementById(
            "toastContainer"
        );

    const toast =
        document.createElement("div");

    toast.className =
        `toast-message toast-${type}`;

    toast.innerText =
        message;

    container.appendChild(toast);

    // Start fade-out
    setTimeout(() => {
        toast.style.opacity = "0";
    }, duration);

    // Remove after fade completes
    setTimeout(() => {
        toast.remove();
    }, duration + 1000);
}

async function loadCorrespondingSectors(macroSectordropdownId, sectorDropdownId) {
    const macroSectorId = parseInt(document.getElementById(macroSectordropdownId).value);
    const sectors = await getSectors();
    const filteredData =
    sectors.filter(
        x => x.MacroEconomicSectorId === macroSectorId
    );

    addDropDownValues( sectorDropdownId, filteredData, "SectorId", "Name" );
}

function loadCorrespondingIndustry(sectorDropdownId, industryDropdownId) {
    const sectorId = parseInt(document.getElementById(sectorDropdownId).value);
    const filteredData =
    industryData.filter(
        x => x.SectorId === sectorId
    );

    addDropDownValues( industryDropdownId, filteredData, "IndustryId", "Name" );
}

function loadCorrespondingBasicIndustry(industryDropdownId, basicIndustryDropdownId) {
    const industryId = parseInt(document.getElementById(industryDropdownId).value);
    const filteredData =
    basicIndustryData.filter(
        x => x.IndustryId === industryId
    );

    addDropDownValues( basicIndustryDropdownId, filteredData, "BasicIndustryId", "Name" );
}