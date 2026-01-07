document.addEventListener("DOMContentLoaded", function () {
    const stateField = document.getElementById("id_state");
    const districtField = document.getElementById("id_district");
    const cityField = document.getElementById("id_city");
    const pincodeField = document.getElementById("id_pincode");

    function populateDropdown(field, data, placeholder="---------") {
        field.innerHTML = `<option value="">${placeholder}</option>`;
        data.forEach(item => {
            let option = document.createElement("option");
            option.value = item.id;
            option.text = item.name || item.code + (item.landmark ? " - " + item.landmark : "");
            field.add(option);
        });
    }

    function clearDropdown(field, placeholder="---------") {
        field.innerHTML = `<option value="">${placeholder}</option>`;
    }

    // When state changes
    stateField.addEventListener("change", function () {
        clearDropdown(districtField, "Select District");
        clearDropdown(cityField, "Select City");
        clearDropdown(pincodeField, "Select Pincode");

        if (this.value) {
            // Get districts of the state
            fetch(`/admin/get-districts/?state=${this.value}`)
                .then(res => res.json())
                .then(data => populateDropdown(districtField, data, "Select District"));

            // Get pincodes of the state
            fetch(`/admin/get-pincodes/?state=${this.value}`)
                .then(res => res.json())
                .then(data => populateDropdown(pincodeField, data, "Select Pincode"));
        }
    });

    // When district changes
    districtField.addEventListener("change", function () {
        clearDropdown(cityField, "Select City");
        clearDropdown(pincodeField, "Select Pincode");

        if (this.value) {
            // Get cities of the district
            fetch(`/admin/get-cities/?district=${this.value}`)
                .then(res => res.json())
                .then(data => populateDropdown(cityField, data, "Select City"));

            // Get pincodes of the district
            fetch(`/admin/get-pincodes/?district=${this.value}`)
                .then(res => res.json())
                .then(data => populateDropdown(pincodeField, data, "Select Pincode"));
        }
    });

    // When city changes
    cityField.addEventListener("change", function () {
        clearDropdown(pincodeField, "Select Pincode");

        if (this.value) {
            // Get pincodes of the city
            fetch(`/admin/get-pincodes/?city=${this.value}`)
                .then(res => res.json())
                .then(data => populateDropdown(pincodeField, data, "Select Pincode"));
        }
    });
});
