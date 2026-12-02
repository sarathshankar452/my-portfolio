
"use strict";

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
        charIndex++;

        typingText.textContent =
            currentRole.substring(0, charIndex);

        if (charIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeEffect, 1800);
            return;
        }
    } else {
        charIndex--;

        typingText.textContent =
            currentRole.substring(0, charIndex);

        if (charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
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
    if (!navMenu || !menuToggle) return;

    navMenu.classList.remove("open");
    menuToggle.classList.remove("active");

    menuToggle.setAttribute("aria-expanded", "false");

    document.body.classList.remove("menu-open");
}

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");

        menuToggle.classList.toggle("active", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        document.body.classList.toggle("menu-open", isOpen);
    });
}

navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
});

// Close mobile menu with Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});


// ==========================================
// 3. NAVBAR SCROLL EFFECT
// ==========================================

const navbar = document.getElementById("navbar");

function updateNavbar() {
    if (!navbar) return;

    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", updateNavbar, {
    passive: true
});

updateNavbar();


// ==========================================
// 4. SCROLL REVEAL ANIMATION
// ==========================================

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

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

} else {

    revealElements.forEach(element => {
        element.classList.add("visible");
    });

}


// ==========================================
// 5. ACTIVE NAVIGATION
// ==========================================

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const sectionId = entry.target.id;

                navLinks.forEach(link => {

                    const isActive =
                        link.getAttribute("href") === "#" + sectionId;

                    link.classList.toggle("active", isActive);

                });

            });

        },
        {
            rootMargin: "-35% 0px -55% 0px"
        }
    );

    sections.forEach(section => {
        sectionObserver.observe(section);
    });
}


// ==========================================
// 6. SCROLL TO TOP BUTTON
// ==========================================

const scrollTopButton = document.getElementById("scroll-top");

function updateScrollButton() {

    if (!scrollTopButton) return;

    if (window.scrollY > 400) {
        scrollTopButton.classList.add("show");
    } else {
        scrollTopButton.classList.remove("show");
    }
}

window.addEventListener("scroll", updateScrollButton, {
    passive: true
});

if (scrollTopButton) {

    scrollTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth"
        });

    });

}


// ==========================================
// 7. SMOOTH INTERNAL NAVIGATION
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const href = link.getAttribute("href");

        if (!href || href === "#") return;

        const target = document.querySelector(href);

        if (!target) return;

        event.preventDefault();

        closeMenu();

        target.scrollIntoView({
            behavior: prefersReducedMotion ? "auto" : "smooth",
            block: "start"
        });

    });

});


// ==========================================
// 8. DYNAMIC FOOTER YEAR
// ==========================================

const footerText = document.getElementById("footer-text");

if (footerText) {

    const currentYear = new Date().getFullYear();

    footerText.textContent =
        `Designed & built by Sharath Shankar. © ${currentYear}`;

}


// ==========================================
// 9. IMAGE FALLBACK
// ==========================================

const profileImage = document.querySelector(".profile-image");

if (profileImage) {

    profileImage.addEventListener("error", () => {

        console.error(
            "Profile image not found. Check the profile.jpg filename."
        );

        profileImage.alt = "Profile image unavailable";

    });

}


// ==========================================
// 10. RESUME LINK VALIDATION
// ==========================================

const resumeLinks = document.querySelectorAll(
    'a[href="Sharath_Shankar_Resume.pdf"]'
);

resumeLinks.forEach(link => {

    link.addEventListener("click", () => {

        console.log("Resume link clicked.");

    });

});


// ==========================================
// 11. CONSOLE MESSAGE
// ==========================================

console.log(
    "%cWelcome to Sharath Shankar's Portfolio!",
    "color:#38bdf8;font-size:18px;font-weight:bold;"
);

console.log(
    "AWS | DevOps | Terraform | Docker | Kubernetes | CI/CD"
);
