/* ======================================
   CHECKOUT PAGE
====================================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let orderItems = document.getElementById("orderItems");
let orderTotal = document.getElementById("orderTotal");

/* ==========================
   DISPLAY ORDER SUMMARY
========================== */

function loadOrderSummary(){

    orderItems.innerHTML = "";

    let total = 0;

    if(cart.length === 0){

        orderItems.innerHTML = "<p>Your cart is empty.</p>";
        orderTotal.innerHTML = "₹0";
        return;

    }

    cart.forEach(function(product){

        let quantity = product.quantity ? parseInt(product.quantity) : 1;

        let price = parseInt(product.price.replace(/[₹,]/g,""));

        total += price * quantity;

        orderItems.innerHTML += `

        <div class="order-item">

            <h4>${product.name}</h4>

            <p>${product.brand}</p>

            <p>${product.price}</p>

            <p>Quantity : ${quantity}</p>

        </div>

        `;

    });

    orderTotal.innerHTML = "₹" + total.toLocaleString();

}

loadOrderSummary();


/* ==========================
   PLACE ORDER
========================== */

document.getElementById("checkoutForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    if(cart.length === 0){

        alert("Your cart is empty!");

        return;

    }

    let customerName = document.getElementById("name").value;

    alert("🎉 Thank you, " + customerName + "!\n\nYour order has been placed successfully.");

    localStorage.removeItem("cart");

    window.location.href = "index.html";

});
