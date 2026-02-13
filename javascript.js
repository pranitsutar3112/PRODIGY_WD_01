const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section");

// Scroll Effect
window.addEventListener("scroll", () => {

    // Navbar background
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Active link highlight
    sections.forEach(section => {
        const top = window.scrollY;
        const offset = section.offsetTop - 150;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (top >= offset && top < offset + height) {
            links.forEach(link => {
                link.classList.remove("active");
                document
                    .querySelector(".nav-links a[href*=" + id + "]")
                    .classList.add("active");
            });
        }
    });
});

// Hamburger Toggle
hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
