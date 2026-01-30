// Smooth input focus animation
const searchInput = document.querySelector("main input");

searchInput.addEventListener("focus", () => {
    searchInput.style.boxShadow = "0 0 12px rgba(226, 55, 68, 0.8)";
});

searchInput.addEventListener("blur", () => {
    searchInput.style.boxShadow = "none";
});

// Header scroll effect
window.addEventListener("scroll", () => {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.backgroundColor = "#c41e2d";
        header.style.boxShadow = "0 4px 10px rgba(0,0,0,0.2)";
    } else {
        header.style.backgroundColor = "#e23744";
        header.style.boxShadow = "none";
    }
});

// Simple typing placeholder animation
const placeholders = [
    "Search for restaurant...",
    "Search for cuisine...",
    "Search for a dish..."
];

let index = 0;

setInterval(() => {
    searchInput.setAttribute("placeholder", placeholders[index]);
    index = (index + 1) % placeholders.length;
}, 2500);
