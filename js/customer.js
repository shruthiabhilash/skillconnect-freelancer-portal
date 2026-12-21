
document.addEventListener("DOMContentLoaded", function () {

    const serviceList = document.getElementById("serviceList");
    const searchService = document.getElementById("searchService");

    const services = JSON.parse(
        localStorage.getItem("skillconnectServices")
    ) || [];

    function displayServices(serviceData) {

        serviceList.innerHTML = "";

        if (serviceData.length === 0) {
            serviceList.innerHTML = "<p>No services found.</p>";
            return;
        }

        serviceData.forEach(function (service) {

            const serviceCard = document.createElement("div");

            serviceCard.innerHTML = `
                <h3>${service.title}</h3>
                <p>Category: ${service.category}</p>
                <p>${service.description}</p>
                <p>Freelancer: ${service.freelancerName}</p>
                <p>Price: ₹${service.price}</p>
            `;

            serviceList.appendChild(serviceCard);

        });

    }

    displayServices(services);

    searchService.addEventListener("input", function () {

        const searchText = searchService.value.toLowerCase();

        const filteredServices = services.filter(function (service) {

            return service.title.toLowerCase().includes(searchText) ||
                   service.category.toLowerCase().includes(searchText);

        });

        displayServices(filteredServices);

    });

});
