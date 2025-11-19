// --------------------------
// MOBILE MENU TOGGLE
// --------------------------
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.style.display =
        navLinks.style.display === "flex" ? "none" : "flex";
});


// --------------------------
// SMOOTH SCROLLING
// --------------------------
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
                .scrollIntoView({ behavior: "smooth" });

        // Close mobile nav after click
        if (window.innerWidth < 900) {
            navLinks.style.display = "none";
        }
    });
});


// --------------------------
// FADE-IN ON SCROLL ANIMATION
// --------------------------
const elements = document.querySelectorAll('section, .project-card, .skill-box');

const fadeInOnScroll = () => {
    const triggerBottom = window.innerHeight - 100;

    elements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }
    });
};

// Initial styles
elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.7s ease-out";
});

window.addEventListener("scroll", fadeInOnScroll);
window.addEventListener("load", fadeInOnScroll);
