// ==========================================
// 1. TYPING ANIMATION
// ==========================================

const typingText = document.getElementById("typing-text");

const roles = [
    "AWS Cloud Engineer",
    "Junior DevOps Engineer",
    "Cloud Infrastructure Engineer",
    "Automation Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {
            deleting = true;

            setTimeout(typeEffect, 1800);
            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
}

typeEffect();


// ==========================================
// 2. MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

function closeMenu() {

    navMenu.classList.remove("open");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", function () {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    document.body.classList.toggle("menu-open", isOpen);
});


navLinks.forEach(link => {

    link.addEventListener("click", function () {

        closeMenu();

    });

});


// ==========================================
// 3. NAVBAR SCROLL EFFECT
// ==========================================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

});


// ==========================================
// 4. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    function (entries, observer) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach(element => {

    revealObserver.observe(element);

});


// ==========================================
// 5. ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("section[id]");

const sectionObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const sectionId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + sectionId) {
                        link.classList.add("active");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px"
    }
);

sections.forEach(section => {

    sectionObserver.observe(section);

});


// ==========================================
// 6. BACK TO TOP BUTTON
// ==========================================

const scrollTopButton = document.getElementById("scroll-top");

window.addEventListener("scroll", function () {

    if (window.scrollY > 400) {

        scrollTopButton.classList.add("show");

    } else {

        scrollTopButton.classList.remove("show");

    }

});

scrollTopButton.addEventListener("click", function () {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


// ==========================================
// 7. SMOOTH SCROLL
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (event) {

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});


// ==========================================
// 8. FOOTER YEAR
// ==========================================

const footer = document.querySelector(".footer");

if (footer) {

    const year = new Date().getFullYear();

    footer.querySelector("p").textContent =
        `Designed & built by Sharath Shankar. © ${year}`;

}


// ==========================================
// 9. CONSOLE MESSAGE
// ==========================================

console.log(
    "%cWelcome to Sharath Shankar's Portfolio!",
    "color: #38bdf8; font-size: 18px; font-weight: bold;"
);

console.log(
    "AWS Cloud | DevOps | Terraform | Docker | CI/CD"
);