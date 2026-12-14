const toggleButton = document.getElementById("menu-toggle");
const menu = document.getElementById("mobile-menu");
const hamburgerIcon = toggleButton.innerHTML;
const lastLink = menu.querySelector("a:last-child");
const mobileLayout = window.matchMedia("(max-width: 1280px)");

function setMenuOpen(isOpen) {
    menu.classList.toggle("active", isOpen);
    document.body.classList.toggle("mobile-menu-open", isOpen);
    toggleButton.innerHTML = isOpen ? "&times;" : hamburgerIcon;
    toggleButton.setAttribute("aria-expanded", String(isOpen));
    toggleButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
}

toggleButton.addEventListener("click", () => {
    setMenuOpen(!menu.classList.contains("active"));
});

mobileLayout.addEventListener("change", (event) => {
    if (!event.matches) setMenuOpen(false);
});

document.addEventListener("keydown", (event) => {
    if (!menu.classList.contains("active")) return;

    if (event.key === "Escape") {
        setMenuOpen(false);
        toggleButton.focus();
    }

    if (event.key === "Tab" && event.shiftKey && document.activeElement === toggleButton) {
        event.preventDefault();
        lastLink.focus();
    }

    if (event.key === "Tab" && !event.shiftKey && document.activeElement === lastLink) {
        event.preventDefault();
        toggleButton.focus();
    }
});
