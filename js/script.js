// ***************************************************************************** //
//    MOBILE MENU
// ***************************************************************************** //
const menu = document.getElementById("mobile-menu");
const openButton = document.getElementById("menu-open");
const closeButton = document.getElementById("menu-close");

function showMenu() {
    menu.hidden = false;
    openButton.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-is-open");
    closeButton.focus();
}

function hideMenu() {
    if (menu.hidden) return;
    menu.hidden = true;
    openButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-is-open");
    openButton.focus();
}

openButton.addEventListener("click", showMenu);
closeButton.addEventListener("click", hideMenu);

document.addEventListener("keydown", (event) => {
    if (menu.hidden) return;

    if (event.key === "Escape") {
        hideMenu();
    }

    // Keep keyboard focus inside the menu while it is open
    if (event.key === "Tab") {
        const items = menu.querySelectorAll("a, button");
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }
});

// Close the menu if the window grows to the desktop layout
window.matchMedia("(min-width: 801px)").addEventListener("change", (event) => {
    if (event.matches) hideMenu();
});


// ***************************************************************************** //
//    PAGES ANIMATIONS
// ***************************************************************************** //
const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target); // Stop observing after animation
            }
        });
    },
    { threshold: 0.1 }
);

document.querySelectorAll(".scroll-fade").forEach((element) => observer.observe(element));
