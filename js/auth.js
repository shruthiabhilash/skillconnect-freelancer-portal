
document.addEventListener("DOMContentLoaded", function () {

    const registerForm = document.getElementById("registerForm");
    const loginForm = document.getElementById("loginForm");

    // Registration
    if (registerForm) {

        registerForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;
            const role = document.getElementById("role").value;

            let users = JSON.parse(localStorage.getItem("skillconnectUsers")) || [];

            const existingUser = users.find(user => user.email === email);

            if (existingUser) {
                document.getElementById("registerMessage").textContent =
                    "This email is already registered.";
                return;
            }

            const newUser = {
                name: name,
                email: email,
                password: password,
                role: role
            };

            users.push(newUser);

            localStorage.setItem("skillconnectUsers", JSON.stringify(users));

            document.getElementById("registerMessage").textContent =
                "Registration successful! Please login.";

            registerForm.reset();

        });
    }

    // Login
    if (loginForm) {

        loginForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const email = document.getElementById("email").value.trim();
            const password = document.getElementById("password").value;

            let users = JSON.parse(localStorage.getItem("skillconnectUsers")) || [];

            const loggedInUser = users.find(user =>
                user.email === email && user.password === password
            );

            if (loggedInUser) {

                localStorage.setItem("skillconnectCurrentUser",
                    JSON.stringify(loggedInUser));

                if (loggedInUser.role === "freelancer") {
                    window.location.href = "../pages/freelancer-dashboard.html";
                } else {
                    window.location.href = "../pages/customer-dashboard.html";
                }

            } else {

                document.getElementById("loginMessage").textContent =
                    "Invalid email or password.";

            }

        });
    }

});
document.addEventListener("DOMContentLoaded", function () {

    const logoutLink = document.getElementById("logoutLink");

    if (logoutLink) {
        logoutLink.addEventListener("click", function () {

            localStorage.removeItem("skillconnectCurrentUser");

        });
    }

});
