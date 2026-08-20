const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    // Temporary admin credentials
    const adminUser = "admin";
    const adminPass = "IMF@2026";

    if (username === adminUser && password === adminPass) {

        sessionStorage.setItem("adminLoggedIn", "true");

        window.location.href = "admin.html";

    } else {

        document.getElementById("error").textContent =
            "Invalid Username or Password.";

    }

});