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

// Technical toolkit cards remain fully visible; their header visuals animate independently.

// Project cards are keyboard-accessible without interfering with their individual links.
document.querySelectorAll(".project-card").forEach(card => {
  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "group");
});
