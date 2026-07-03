/* ======================================
   VENDOR DASHBOARD
====================================== */

let vendorProducts = JSON.parse(localStorage.getItem("vendorProducts")) || [];

let productContainer = document.getElementById("vendorProducts");
let totalProducts = document.getElementById("totalProducts");

/* ==========================
   DISPLAY PRODUCTS
========================== */

function displayProducts(){

    productContainer.innerHTML = "";

    totalProducts.innerHTML = vendorProducts.length;

    vendorProducts.forEach(function(product,index){

        productContainer.innerHTML += `

        <div class="product-card">

            <img src="${product.image}" alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.brand}</p>

            <p>${product.category}</p>

            <p class="price">${product.price}</p>

            <div class="product-buttons">

                <button
                class="edit-btn"
                onclick="editProduct(${index})">

                Edit

                </button>

                <button
                class="delete-btn"
                onclick="deleteProduct(${index})">

                Delete

                </button>

            </div>

        </div>

        `;

    });

}

/* ==========================
   ADD PRODUCT
========================== */

document.getElementById("productForm")
.addEventListener("submit",function(e){

    e.preventDefault();

    let product={

        name:document.getElementById("productName").value,

        brand:document.getElementById("brand").value,

        category:document.getElementById("category").value,

        price:document.getElementById("price").value,

        image:document.getElementById("image").value

    };

    vendorProducts.push(product);

    localStorage.setItem("vendorProducts",
    JSON.stringify(vendorProducts));

    alert("Product Added Successfully!");

    document.getElementById("productForm").reset();

    displayProducts();

});


/* ==========================
   EDIT PRODUCT
========================== */

function editProduct(index){

    let product = vendorProducts[index];

    let newName = prompt("Product Name",product.name);

    let newBrand = prompt("Brand",product.brand);

    let newCategory = prompt("Category",product.category);

    let newPrice = prompt("Price",product.price);

    let newImage = prompt("Image Path",product.image);

    if(newName && newBrand && newCategory && newPrice && newImage){

        vendorProducts[index]={

            name:newName,

            brand:newBrand,

            category:newCategory,

            price:newPrice,

            image:newImage

        };

        localStorage.setItem("vendorProducts",
        JSON.stringify(vendorProducts));

        displayProducts();

        alert("Product Updated Successfully!");

    }

}


/* ==========================
   DELETE PRODUCT
========================== */

function deleteProduct(index){

    if(confirm("Delete this product?")){

        vendorProducts.splice(index,1);

        localStorage.setItem("vendorProducts",
        JSON.stringify(vendorProducts));

        displayProducts();

    }

}


/* ==========================
   PAGE LOAD
========================== */

displayProducts();
