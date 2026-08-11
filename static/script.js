console.log("Student Registration System Loaded");

document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");

    form.addEventListener("submit", function () {

        const name = document.getElementById("name").value.trim();
        const usn = document.getElementById("usn").value.trim();
        const dept = document.getElementById("dept").value.trim();

        if (!name || !usn || !dept) {
            alert("Please fill in all fields.");
            return;
        }

        console.log("Student registration submitted");
    });

});