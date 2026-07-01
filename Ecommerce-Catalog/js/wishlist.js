// ======================================
// ShopVerse Wishlist
// Developed by Himanshu Chaudhary
// ======================================

// Remove Product from Wishlist

const removeButtons = document.querySelectorAll(".remove-btn");

removeButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card = button.closest(".cart-item");

        card.remove();

        alert("❤️ Product removed from Wishlist.");

    });

});

// Move All to Cart

const moveButton = document.querySelector(".checkout-btn");

if (moveButton) {

    moveButton.addEventListener("click", () => {

        alert("🛒 All wishlist products moved to Cart successfully.");

    });

}

// Wishlist Animation

const wishlistCards = document.querySelectorAll(".cart-item");

wishlistCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "translateY(-8px)";
        card.style.transition = ".3s";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "translateY(0)";

    });

});

// Page Animation

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition = ".8s";

        document.body.style.opacity = "1";

    }, 150);

});

console.log("Wishlist Loaded Successfully");