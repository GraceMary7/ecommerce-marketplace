/* =====================================
   SHOP EASY HOMEPAGE JAVASCRIPT
===================================== */

/* ---------- Banner Slider ---------- */

const banners = [

"images/banners/banner1.jpg",

"images/banners/banner2.jpg",

"images/banners/banner3.jpg",

"images/banners/banner4.jpg",

"images/banners/banner5.jpg"

];

let index = 0;

function changeBanner(){

let banner = document.getElementById("slide");

index++;

if(index >= banners.length){

index = 0;

}

banner.src = banners[index];

}

/* Change banner every 3 seconds */

setInterval(changeBanner,3000);


/* ---------- Search ---------- */

const searchBox = document.querySelector(".search-bar input");

searchBox.addEventListener("keyup",function(event){

if(event.key === "Enter"){

alert("Searching for : " + searchBox.value);

}

});


/* ---------- Add To Cart Buttons ---------- */

const cartButtons = document.querySelectorAll("button");

cartButtons.forEach(function(button){

if(button.innerText==="Add to Cart"){

button.addEventListener("click",function(){

alert("Product Added Successfully!");

});

}

});


/* ---------- Newsletter ---------- */

const form = document.querySelector(".newsletter form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you for subscribing!");

form.reset();

});


/* ---------- Welcome Message ---------- */

window.onload=function(){

console.log("Welcome to ShopEasy");

}
