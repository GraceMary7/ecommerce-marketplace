/* ======================================
   SHOP EASY PRODUCTS JAVASCRIPT
====================================== */

// Search Function

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function () {

    let searchValue = searchInput.value.toLowerCase();

    let products = document.querySelectorAll(".product-card");

    products.forEach(function (product) {

        let productName = product.querySelector("h3").innerText.toLowerCase();

        let brandName = product.querySelector(".brand").innerText.toLowerCase();

        if (
            productName.includes(searchValue) ||
            brandName.includes(searchValue)
        ) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

});


/* ======================================
   CATEGORY FILTER
====================================== */

const categoryFilter = document.getElementById("categoryFilter");

categoryFilter.addEventListener("change", function () {

    let category = categoryFilter.value;

    let sections = document.querySelectorAll(".products");

    sections.forEach(function(section){

        if(category==="all"){

            section.style.display="block";

        }

        else if(section.classList.contains(category)){

            section.style.display="block";

        }

        else{

            section.style.display="none";

        }

    });

});


/* ======================================
   ADD TO CART
====================================== */

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let addButtons = document.querySelectorAll(".product-card button:first-of-type");

addButtons.forEach(function(button){

    button.addEventListener("click",function(){

        let card = button.parentElement;

        let product = {

            name: card.querySelector("h3").innerText,

            brand: card.querySelector(".brand").innerText,

            price: card.querySelector(".price").innerText,

            image: card.querySelector("img").src

        };

        cart.push(product);

        localStorage.setItem("cart", JSON.stringify(cart));

        alert(product.name + " added to cart!");

        updateCartCount();

    });

});


/* ======================================
   CART COUNT
====================================== */

function updateCartCount(){

    let cartLink = document.querySelector(".header-menu a[href='cart.html']");

    if(cartLink){

        cartLink.innerHTML =
        `<i class="fa-solid fa-cart-shopping"></i>
        Cart (${cart.length})`;

    }

}

updateCartCount();


/* ======================================
   VIEW DETAILS
====================================== */

let detailButtons=document.querySelectorAll(".product-card button:last-of-type");

detailButtons.forEach(function(button){

button.addEventListener("click",function(){

let card=button.parentElement;

let product={

name:card.querySelector("h3").innerText,

brand:card.querySelector(".brand").innerText,

price:card.querySelector(".price").innerText,

image:card.querySelector("img").src

};

localStorage.setItem("selectedProduct",JSON.stringify(product));

});

});


/* ======================================
   PAGE LOADED
====================================== */

console.log("Products Page Loaded Successfully");
