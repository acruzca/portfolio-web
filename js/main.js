/* ======================================
   PORTFOLIO WEB
   Antonio Cruz Cánovas
   main.js
====================================== */

// Año automático en el footer
document.addEventListener("DOMContentLoaded", () => {
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// Scroll suave para enlaces internos
const internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach(link => {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});

// Efecto navbar al hacer scroll
const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {
    if (!navbar) return;

    if (window.scrollY > 80) {
        navbar.classList.add("nav-scrolled");
    } else {
        navbar.classList.remove("nav-scrolled");
    }
});

// Animación de aparición de tarjetas
const animatedElements = document.querySelectorAll(".card, .tech, .about");

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold: 0.15
    }
);

animatedElements.forEach(element => {
    element.classList.add("hidden");
    observer.observe(element);
});

// Buscador de proyectos, si lo añades al HTML
const searchInput = document.getElementById("projectSearch");
const projectCards = document.querySelectorAll(".card");

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase().trim();

        projectCards.forEach(card => {
            const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
            const description = card.querySelector("p")?.textContent.toLowerCase() || "";
            const tags = card.textContent.toLowerCase();

            const matches =
                title.includes(searchText) ||
                description.includes(searchText) ||
                tags.includes(searchText);

            card.style.display = matches ? "block" : "none";
        });
    });
}

// Botón volver arriba, si lo añades al HTML
const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 500) {
            backToTopButton.classList.add("visible");
        } else {
            backToTopButton.classList.remove("visible");
        }
    });

    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}
