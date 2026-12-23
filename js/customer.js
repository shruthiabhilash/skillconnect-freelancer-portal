

document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(
        localStorage.getItem("skillConnectCurrentUser")
    );

    const serviceList = document.getElementById("serviceList");
    const searchService = document.getElementById("searchService");

    let services = JSON.parse(
        localStorage.getItem("skillConnectServices")
    ) || [];

    if (!currentUser || currentUser.role !== "customer") {
        window.location.href = "login.html";
        return;
    }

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

                <button class="bookService"
                        data-id="${service.id}">
                    Book Service
                </button>
            `;

            serviceList.appendChild(serviceCard);
        });
    }

    searchService.addEventListener("input", function () {

        const searchText = searchService.value.toLowerCase();

        const filteredServices = services.filter(function (service) {
            return service.title.toLowerCase().includes(searchText) ||
                   service.category.toLowerCase().includes(searchText);
        });

        displayServices(filteredServices);
    });

    serviceList.addEventListener("click", function (event) {

        if (event.target.classList.contains("bookService")) {

            const serviceId = event.target.getAttribute("data-id");

            const selectedService = services.find(function (service) {
                return service.id == serviceId;
            });

            if (!selectedService) {
                alert("Service not found!");
                return;
            }

            let bookings = JSON.parse(
                localStorage.getItem("skillConnectBookings")
            ) || [];

            const booking = {
                id: Date.now(),
                serviceId: selectedService.id,
                serviceTitle: selectedService.title,
                freelancerName: selectedService.freelancerName,
                freelancerEmail: selectedService.freelancerEmail,
                customerName: currentUser.name,
                customerEmail: currentUser.email,
                price: selectedService.price,
                status: "Pending"
            };

            bookings.push(booking);

            localStorage.setItem(
                "skillConnectBookings",
                JSON.stringify(bookings)
            );

            alert("Booking request submitted successfully!");
        }
    });

    displayServices(services);

});

