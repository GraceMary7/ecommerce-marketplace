/* ======================================
   PROFILE PAGE
====================================== */

// Get user from localStorage

let user = JSON.parse(localStorage.getItem("user"));

// Display user information

if(user){

    document.getElementById("userName").innerHTML = user.name;

    document.getElementById("userEmail").innerHTML = user.email;

    document.getElementById("userPhone").innerHTML = user.phone;

}


/* ======================================
   EDIT PROFILE
====================================== */

document.getElementById("editBtn").addEventListener("click", function(){

    let newName = prompt("Enter your name", user.name);

    let newEmail = prompt("Enter your email", user.email);

    let newPhone = prompt("Enter your mobile number", user.phone);

    if(newName && newEmail && newPhone){

        user.name = newName;

        user.email = newEmail;

        user.phone = newPhone;

        localStorage.setItem("user", JSON.stringify(user));

        document.getElementById("userName").innerHTML = user.name;

        document.getElementById("userEmail").innerHTML = user.email;

        document.getElementById("userPhone").innerHTML = user.phone;

        alert("Profile Updated Successfully!");

    }

});


/* ======================================
   LOGOUT
====================================== */

document.getElementById("logoutBtn").addEventListener("click", function(){

    let confirmLogout = confirm("Are you sure you want to logout?");

    if(confirmLogout){

        localStorage.setItem("isLoggedIn", "true");
        window.location.href = "index.html";
        
    }

});
