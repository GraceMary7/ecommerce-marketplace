/* ======================================
   LOGIN PAGE
====================================== */

// ==========================
// SHOW / HIDE PASSWORD
// ==========================

const togglePassword = document.getElementById("togglePassword");
const password = document.getElementById("password");

togglePassword.addEventListener("click", function () {

    if (password.type === "password") {

        password.type = "text";

        togglePassword.classList.remove("fa-eye");
        togglePassword.classList.add("fa-eye-slash");

    } else {

        password.type = "password";

        togglePassword.classList.remove("fa-eye-slash");
        togglePassword.classList.add("fa-eye");

    }

});


// ==========================
// REMEMBER ME
// ==========================

window.onload = function () {

    let savedEmail = localStorage.getItem("rememberUser");

    if (savedEmail) {

        document.getElementById("email").value = savedEmail;
        document.getElementById("rememberMe").checked = true;

    }

};


// ==========================
// LOGIN
// ==========================

document.getElementById("loginForm").addEventListener("submit", function (e) {

    e.preventDefault();

    let email = document.getElementById("email").value.trim();

    let pass = document.getElementById("password").value;

    let remember = document.getElementById("rememberMe").checked;

    let user = JSON.parse(localStorage.getItem("user"));

    if (!user) {

        alert("No account found. Please register first.");

        window.location.href = "register.html";

        return;

    }

    if (email === user.email && pass === user.password) {

        if (remember) {

            localStorage.setItem("rememberUser", email);

        } else {

            localStorage.removeItem("rememberUser");

        }

        alert("Login Successful!");

        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "index.html";

    } else {

        alert("Invalid Email or Password!");

    }

});
