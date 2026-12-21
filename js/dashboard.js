
document.addEventListener("DOMContentLoaded", function () {

    const myServices = document.getElementById("myServices");

    const currentUser = JSON.parse(
        localStorage.getItem("skillconnectCurrentUser")
    );

    const services = JSON.parse(
        localStorage.getItem("skillconnectServices")
    ) || [];

    const freelancerServices = services.filter(service =>
        service.freelancerEmail === currentUser.email
    );

    if (freelancerServices.length > 0) {

        myServices.innerHTML = "";

        freelancerServices.forEach(function (service) {

            const serviceCard = document.createElement("div");

            serviceCard.innerHTML = `
                <h4>${service.title}</h4>
                <p>${service.category}</p>
                <p>${service.description}</p>
                <p>Price: ₹${service.price}</p>
            `;

            myServices.appendChild(serviceCard);

        });

    }

});
