const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Expand/collapse technical toolkit cards.
document.querySelectorAll("#skills .skill-trigger").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".skill-card");
    const details = card?.querySelector(".skill-details");
    if (!details) return;
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    details.hidden = isOpen;
    card.classList.toggle("is-open", !isOpen);
  });
});

// Project cards are keyboard-accessible without interfering with their individual links.
document.querySelectorAll(".project-card").forEach(card => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "group");
});
