/* ======================================
   PRODUCT DETAILS JAVASCRIPT
====================================== */

// Get selected product from localStorage

let product = JSON.parse(localStorage.getItem("selectedProduct"));

if(product){

document.getElementById("productImage").src = product.image;

document.getElementById("productName").innerHTML = product.name;

document.getElementById("productBrand").innerHTML = product.brand;

document.getElementById("productPrice").innerHTML = product.price;

}


/* ======================================
   ADD TO CART
====================================== */

let addButton = document.getElementById("addCart");

addButton.addEventListener("click",function(){

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let quantity = document.getElementById("quantity").value;

product.quantity = quantity;

cart.push(product);

localStorage.setItem("cart",JSON.stringify(cart));

alert("Product Added to Cart Successfully!");

});


/* ======================================
   BUY NOW
====================================== */

let buyButton=document.getElementById("buyNow");

buyButton.addEventListener("click",function(){

window.location.href="checkout.html";

});


/* ======================================
   PAGE LOADED
====================================== */

console.log("Product Details Loaded Successfully");
