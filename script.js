const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();


// Expand/collapse technical toolkit cards.
document.querySelectorAll("#skills .skill-trigger").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".skill-card");
    const details = card.querySelector(".skill-details");
    const isOpen = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!isOpen));
    details.hidden = isOpen;
    card.classList.toggle("is-open", !isOpen);
  });
});
