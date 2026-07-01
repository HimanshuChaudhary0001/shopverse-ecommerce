// ===============================
// ShopVerse Ecommerce
// Developed by Himanshu Chaudhary
// ===============================

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        ?.scrollIntoView({
            behavior:"smooth"
        });

    });

});

// Navbar Shadow
window.addEventListener("scroll",()=>{

    const nav=document.querySelector("nav");

    if(window.scrollY>50){

        nav.style.boxShadow="0 15px 35px rgba(0,0,0,.4)";

    }

    else{

        nav.style.boxShadow="none";

    }

});

// Product Buttons

const buttons=document.querySelectorAll(".product-card button");

buttons.forEach(btn=>{

    btn.addEventListener("click",()=>{

        btn.innerHTML="✔ Added";

        btn.style.background="#16a34a";

        setTimeout(()=>{

            btn.innerHTML="Add to Cart";

            btn.style.background="linear-gradient(135deg,#2563eb,#7c3aed)";

        },1800);

    });

});

// Hover Animation

const cards=document.querySelectorAll(".product-card");

cards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-12px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});
// ===============================
// Hero Animation
// ===============================

window.addEventListener("load", () => {

    const hero = document.querySelector(".hero");

    hero.style.opacity = "0";
    hero.style.transform = "translateY(40px)";

    setTimeout(() => {
        hero.style.transition = "all 1s ease";
        hero.style.opacity = "1";
        hero.style.transform = "translateY(0)";
    }, 200);

});

// ===============================
// Scroll Reveal Animation
// ===============================

const revealElements = document.querySelectorAll(
    ".category-card, .product-card, .newsletter, footer"
);

const revealOnScroll = () => {

    revealElements.forEach((el) => {

        const top = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (top < windowHeight - 100) {

            el.style.opacity = "1";
            el.style.transform = "translateY(0)";

        }

    });

};

revealElements.forEach((el) => {

    el.style.opacity = "0";
    el.style.transform = "translateY(40px)";
    el.style.transition = "all .8s ease";

});

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

// ===============================
// Newsletter Subscribe
// ===============================

const subscribeBtn = document.querySelector(".newsletter-box button");

if (subscribeBtn) {

    subscribeBtn.addEventListener("click", () => {

        const email = document.querySelector(".newsletter-box input").value;

        if (email.trim() === "") {

            alert("Please enter your email.");

            return;

        }

        alert("🎉 Thank you for subscribing!");

        document.querySelector(".newsletter-box input").value = "";

    });

}