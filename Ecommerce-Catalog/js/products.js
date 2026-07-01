// ==========================================
// ShopVerse Products
// Developed by Himanshu Chaudhary
// ==========================================

const productsContainer = document.getElementById("productsContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

let allProducts = [];

// Load Products

async function loadProducts(){

    try{

        productsContainer.innerHTML="<h2>Loading Products...</h2>";

        const response = await fetch("https://fakestoreapi.com/products");

        allProducts = await response.json();

        displayProducts(allProducts);

    }

    catch(error){

        productsContainer.innerHTML=
        "<h2>Unable to load products.</h2>";

        console.log(error);

    }

}

// Display Products

function displayProducts(products){

    productsContainer.innerHTML="";

    products.forEach(product=>{

        productsContainer.innerHTML+=`

<div class="product-card">

<img src="${product.image}" alt="${product.title}">

<h3>${product.title.substring(0,35)}...</h3>

<p class="price">₹ ${(product.price*85).toFixed(0)}</p>

<p>⭐ ${product.rating.rate}</p>

<button>Add to Cart</button>

</div>

`;

    });

}

loadProducts();
// ==========================================
// Search Products
// ==========================================

searchInput.addEventListener("keyup", () => {

    const keyword = searchInput.value.toLowerCase();

    const filteredProducts = allProducts.filter(product =>
        product.title.toLowerCase().includes(keyword)
    );

    displayProducts(filteredProducts);

});

// ==========================================
// Category Filter
// ==========================================

categoryFilter.addEventListener("change", () => {

    const category = categoryFilter.value;

    if(category === "all"){

        displayProducts(allProducts);
        return;

    }

    const filteredProducts = allProducts.filter(product =>
        product.category === category
    );

    displayProducts(filteredProducts);

});

// ==========================================
// Add To Cart
// ==========================================

productsContainer.addEventListener("click",(e)=>{

    if(e.target.tagName==="BUTTON"){

        const card=e.target.closest(".product-card");

        const title=card.querySelector("h3").innerText;

        alert(title + " added to cart successfully.");

    }

});

// ==========================================
// Loading Animation
// ==========================================

window.addEventListener("load",()=>{

    document.body.style.opacity="0";

    setTimeout(()=>{

        document.body.style.transition="opacity .8s";

        document.body.style.opacity="1";

    },100);

});

// ==========================================
// Console Message
// ==========================================

console.log("ShopVerse Products Loaded Successfully");