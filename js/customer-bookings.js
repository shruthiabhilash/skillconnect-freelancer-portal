
document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(
        localStorage.getItem("skillconnectCurrentUser")
    );

    const bookingList = document.getElementById("customerBookings");

    if (!currentUser || currentUser.role !== "customer") {
        window.location.href = "login.html";
        return;
    }

    function displayBookings() {

        let bookings = JSON.parse(
            localStorage.getItem("skillConnectBookings")
        ) || [];

        const myBookings = bookings.filter(function (booking) {
            return booking.customerEmail === currentUser.email;
        });

        bookingList.innerHTML = "";

        if (myBookings.length === 0) {
            bookingList.innerHTML =
                "<p>You haven't booked any services yet.</p>";
            return;
        }

        myBookings.forEach(function (booking) {

            const bookingCard = document.createElement("div");

            bookingCard.innerHTML = `
                <h3>${booking.serviceTitle}</h3>
                <p>Freelancer: ${booking.freelancerName}</p>
                <p>Price: ₹${booking.price}</p>
                <p>Status: <strong>${booking.status}</strong></p>

                ${booking.status === "Pending" ?
                    `<button class="cancelBooking" data-id="${booking.id}">
                        Cancel Booking
                    </button>` : ""}
            `;

            bookingList.appendChild(bookingCard);
        });
    }

    bookingList.addEventListener("click", function (event) {

        if (event.target.classList.contains("cancelBooking")) {

            const bookingId = event.target.getAttribute("data-id");

            let bookings = JSON.parse(
                localStorage.getItem("skillConnectBookings")
            ) || [];

            bookings = bookings.filter(function (booking) {
                return !(booking.id == bookingId &&
                         booking.customerEmail === currentUser.email &&
                         booking.status === "Pending");
            });

            localStorage.setItem(
                "skillConnectBookings",
                JSON.stringify(bookings)
            );

            displayBookings();
            alert("Booking cancelled successfully!");
        }
    });

    displayBookings();

});
