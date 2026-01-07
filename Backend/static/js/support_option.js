document.addEventListener("DOMContentLoaded", function(){
    const categoryField = document.getElementById('id_category');
    const contactField = document.getElementById('id_contact_info');

    console.log("loaded");

    function updateField() {
        console.log("Category value:", categoryField.value);

        if (categoryField.value === "email") {
            contactField.type = "email";
            contactField.placeholder = "Enter Email";
            console.log("👉 Contact field set to Email");
        } else if (categoryField.value === "calling") {
            contactField.type = "tel";
            contactField.placeholder = "Enter Phone Number";
            console.log("👉 Contact field set to Calling");
        } else if (categoryField.value === "whatsapp") {
            contactField.type = "tel";
            contactField.placeholder = "Enter WhatsApp Number";
            console.log("👉 Contact field set to WhatsApp");
        } else {
            contactField.type = "text";
            contactField.placeholder = "Enter Contact Info";
            console.log("👉 Default Contact field");
        }
    }

    // Page load hone par call karo
    updateField();

    // Change hone par call karo
    categoryField.addEventListener("change", updateField);
});
