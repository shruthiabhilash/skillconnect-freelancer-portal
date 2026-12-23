
document.addEventListener("DOMContentLoaded", function () {

    const currentUser = JSON.parse(
        localStorage.getItem("skillconnectCurrentUser")
    );

    const bookingList = document.getElementById("freelancerBookings");

    if (!currentUser || currentUser.role !== "freelancer") {
        window.location.href = "login.html";
        return;
    }

    function displayBookings() {

        let bookings = JSON.parse(
            localStorage.getItem("skillConnectBookings")
        ) || [];

        const myBookings = bookings.filter(function (booking) {
            return booking.freelancerEmail === currentUser.email;
        });

        bookingList.innerHTML = "";

        if (myBookings.length === 0) {
            bookingList.innerHTML = "<p>No booking requests yet.</p>";
            return;
        }

        myBookings.forEach(function (booking) {

            const bookingCard = document.createElement("div");

            bookingCard.innerHTML = `
                <h3>${booking.serviceTitle}</h3>
                <p>Customer: ${booking.customerName}</p>
                <p>Email: ${booking.customerEmail}</p>
                <p>Price: ₹${booking.price}</p>
                <p>Status: <strong>${booking.status}</strong></p>

                <button class="acceptBooking" data-id="${booking.id}">
                    Accept
                </button>

                <button class="rejectBooking" data-id="${booking.id}">
                    Reject
                </button>
            `;

            bookingList.appendChild(bookingCard);
        });
    }

    bookingList.addEventListener("click", function (event) {

        const bookingId = event.target.getAttribute("data-id");

        if (!bookingId) {
            return;
        }

        let bookings = JSON.parse(
            localStorage.getItem("skillConnectBookings")
        ) || [];

        const booking = bookings.find(function (item) {
            return item.id == bookingId &&
                   item.freelancerEmail === currentUser.email;
        });

        if (!booking) {
            return;
        }

        if (event.target.classList.contains("acceptBooking")) {
            booking.status = "Accepted";
        }

        if (event.target.classList.contains("rejectBooking")) {
            booking.status = "Rejected";
        }

        localStorage.setItem(
            "skillConnectBookings",
            JSON.stringify(bookings)
        );

        displayBookings();
    });

    displayBookings();

});
