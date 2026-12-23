

document.addEventListener("DOMContentLoaded", function () {

    const myServices = document.getElementById("myServices");

    const currentUser = JSON.parse(
        localStorage.getItem("skillconnectCurrentUser")
    );

    if (!currentUser || currentUser.role !== "freelancer") {
        window.location.href = "login.html";
        return;
    }

    let services = JSON.parse(
        localStorage.getItem("skillconnectServices")
    ) || [];

    function displayServices() {

        const freelancerServices = services.filter(function (service) {
            return service.freelancerEmail === currentUser.email;
        });

        myServices.innerHTML = "";

        if (freelancerServices.length === 0) {
            myServices.innerHTML = "<p>You haven't added any services yet.</p>";
            return;
        }

        freelancerServices.forEach(function (service) {

            const serviceCard = document.createElement("div");

            serviceCard.innerHTML = `
                <h4>${service.title}</h4>
                <p>${service.category}</p>
                <p>${service.description}</p>
                <p>Price: ₹${service.price}</p>
                <button class="editService" data-id="${service.id}">Edit</button>
                <button class="deleteService" data-id="${service.id}">Delete</button>
            `;

            myServices.appendChild(serviceCard);

        });
    }

    myServices.addEventListener("click", function (event) {

        const serviceId = event.target.getAttribute("data-id");

        if (event.target.classList.contains("editService")) {

            const service = services.find(function (item) {
                return item.id == serviceId;
            });

            const newTitle = prompt("Enter service title:", service.title);
            if (newTitle === null) return;

            const newCategory = prompt("Enter category:", service.category);
            if (newCategory === null) return;

            const newDescription = prompt("Enter description:", service.description);
            if (newDescription === null) return;

            const newPrice = prompt("Enter price:", service.price);
            if (newPrice === null) return;

            if (
                newTitle.trim() === "" ||
                newCategory.trim() === "" ||
                newDescription.trim() === "" ||
                newPrice.trim() === "" ||
                !Number.isFinite(Number(newPrice)) ||
                Number(newPrice) < 0
            ) {
                alert("Please enter valid service details.");
                return;
            }

            service.title = newTitle.trim();
            service.category = newCategory.trim();
            service.description = newDescription.trim();
            service.price = Number(newPrice);

            localStorage.setItem(
                "skillconnectServices",
                JSON.stringify(services)
            );

            alert("Service updated successfully!");
            displayServices();
        }

        if (event.target.classList.contains("deleteService")) {

            const confirmDelete = confirm(
                "Are you sure you want to delete this service?"
            );

            if (confirmDelete) {

                services = services.filter(function (service) {
                    return service.id != serviceId;
                });

                localStorage.setItem(
                    "skillconnectServices",
                    JSON.stringify(services)
                );

                alert("Service deleted successfully!");
                displayServices();
            }
        }

    });

    displayServices();

});

