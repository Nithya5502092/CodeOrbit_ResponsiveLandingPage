// ==========================================
// NENI - Responsive Landing Page
// JavaScript Functionality
// ==========================================

// Get mobile menu elements
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Get contact form elements
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");


// ==========================================
// 1. MOBILE NAVIGATION MENU
// ==========================================

function toggleMenu() {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
}

menuToggle.addEventListener("click", toggleMenu);


// ==========================================
// 2. CLOSE MENU AFTER CLICKING A LINK
// ==========================================

const navigationLinks = navLinks.querySelectorAll("a");

navigationLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});


// ==========================================
// 3. CLOSE MENU WHEN CLICKING OUTSIDE
// ==========================================

document.addEventListener("click", function(event) {

    const clickedInsideMenu = navLinks.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

});


// ==========================================
// 4. CLOSE MENU USING ESCAPE KEY
// ==========================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    }

});


// ==========================================
// 5. CONTACT FORM SUBMISSION
// ==========================================

contactForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {

        formMessage.textContent = "Please fill in all the fields.";
        return;

    }

    formMessage.textContent =
        "Thank you, " + name + "! Your message has been received.";

    formMessage.style.color = "#16c784";

    contactForm.reset();

});