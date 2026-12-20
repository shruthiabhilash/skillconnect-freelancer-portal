
document.addEventListener("DOMContentLoaded", function () {

    const serviceForm = document.getElementById("serviceForm");

    const currentUser = JSON.parse(
        localStorage.getItem("skillconnectCurrentUser")
    );

    if (!currentUser || currentUser.role !== "freelancer") {
        alert("Please login as a freelancer to add services.");
        window.location.href = "login.html";
        return;
    }

    serviceForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const title = document.getElementById("serviceTitle").value.trim();
        const category = document.getElementById("category").value;
        const description = document.getElementById("description").value.trim();
        const price = Number(document.getElementById("price").value);

        let services = JSON.parse(
            localStorage.getItem("skillconnectServices")
        ) || [];

        const newService = {
            id: Date.now(),
            freelancerEmail: currentUser.email,
            freelancerName: currentUser.name,
            title: title,
            category: category,
            description: description,
            price: price
        };

        services.push(newService);

        localStorage.setItem(
            "skillconnectServices",
            JSON.stringify(services)
        );

        document.getElementById("serviceMessage").textContent =
            "Your service has been published successfully!";

        serviceForm.reset();

    });

});
