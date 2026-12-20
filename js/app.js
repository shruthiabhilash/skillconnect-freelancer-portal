
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to SkillConnect!");

    const currentYear = document.getElementById("year");

    if (currentYear) {
        currentYear.textContent = new Date().getFullYear();
    }

});
