/* ======================================
   REGISTER PAGE
====================================== */

document.getElementById("registerForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    // Get form values
    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let phone = document.getElementById("phone").value.trim();

    let password = document.getElementById("password").value;

    let confirmPassword = document.getElementById("confirmPassword").value;

    // Check passwords
    if(password !== confirmPassword){

        alert("Passwords do not match!");

        return;

    }

    // Create user object
    let user = {

        name: name,

        email: email,

        phone: phone,

        password: password

    };

    // Save user
    localStorage.setItem("user", JSON.stringify(user));

    alert("Registration Successful!");

    // Go to login page
    window.location.href = "login.html";

});
