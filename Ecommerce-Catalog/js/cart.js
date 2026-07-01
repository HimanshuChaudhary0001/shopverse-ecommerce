// ===============================
// ShopVerse Cart
// Developed by Himanshu Chaudhary
// ===============================

const quantityContainers = document.querySelectorAll(".quantity");

quantityContainers.forEach(container => {

    const minus = container.children[0];
    const count = container.children[1];
    const plus = container.children[2];

    let quantity = parseInt(count.innerText);

    minus.addEventListener("click", () => {

        if(quantity > 1){

            quantity--;

            count.innerText = quantity;

        }

    });

    plus.addEventListener("click", () => {

        quantity++;

        count.innerText = quantity;

    });

});

// Remove Product

document.querySelectorAll(".remove-btn").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.parentElement.remove();

        alert("Product removed from cart.");

    });

});

// Checkout

const checkoutBtn = document.querySelector(".checkout-btn");

if(checkoutBtn){

checkoutBtn.addEventListener("click",()=>{

alert("🎉 Thank you for shopping with ShopVerse!");

});

}