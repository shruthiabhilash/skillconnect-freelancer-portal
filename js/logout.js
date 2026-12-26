
document.addEventListener("DOMContentLoaded", function () {

    const logoutLink = document.getElementById("logoutLink");

    if (logoutLink) {
        logoutLink.addEventListener("click", function () {
            localStorage.removeItem("skillconnectCurrentUser");
        });
    }

});
