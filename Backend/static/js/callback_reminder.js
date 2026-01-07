document.addEventListener("DOMContentLoaded", function () {
    function toggleReminderField() {
        const statusField = document.querySelector("#id_status");
        const reminderRow = document.querySelector(".form-row.field-reminder");

        if (!statusField || !reminderRow) return;

        if (statusField.value === "call_back_request") {
            reminderRow.style.display = "block";
        } else {
            reminderRow.style.display = "none";
            const input = reminderRow.querySelector("input");
            if (input) input.value = ""; // clear reminder if not needed
        }
    }

    const statusField = document.querySelector("#id_status");
    if (statusField) {
        statusField.addEventListener("change", toggleReminderField);
        toggleReminderField(); // run once on page load
    }
});
