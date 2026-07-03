/* ======================================
   SHOPPING CART
====================================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartItems = document.getElementById("cartItems");

let totalPrice = document.getElementById("totalPrice");

/* ===========================
   DISPLAY CART ITEMS
=========================== */

function displayCart() {

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <h2 style="text-align:center;color:gray;">
                🛒 Your cart is empty
            </h2>
        `;

        totalPrice.innerHTML = "₹0";

        return;
    }

    cart.forEach(function(product, index) {

        let price = parseInt(product.price.replace(/[₹,]/g, ""));

        let quantity = product.quantity ? parseInt(product.quantity) : 1;

        total += price * quantity;

        cartItems.innerHTML += `

        <div class="cart-item">

            <img src="${product.image}" alt="${product.name}">

            <div class="item-details">

                <h2>${product.name}</h2>

                <p>${product.brand}</p>

                <p class="price">${product.price}</p>

                <p>Quantity : ${quantity}</p>

            </div>

            <button
            class="remove-btn"
            onclick="removeItem(${index})">

            Remove

            </button>

        </div>

        `;

    });

    totalPrice.innerHTML = "₹" + total.toLocaleString();

}

/* ===========================
   REMOVE ITEM
=========================== */

function removeItem(index){

    cart.splice(index,1);

    localStorage.setItem("cart",JSON.stringify(cart));

    displayCart();

}

/* ===========================
   CHECKOUT BUTTON
=========================== */

document.getElementById("checkoutBtn")
.addEventListener("click",function(){

    if(cart.length===0){

        alert("Your cart is empty!");

    }

    else{

        window.location.href="checkout.html";

    }

});

/* ===========================
   LOAD PAGE
=========================== */

displayCart();
