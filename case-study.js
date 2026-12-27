(() => {
  const sections = [...document.querySelectorAll(".case-content section")];
  if (!sections.length) return;
  const slug = document.body.dataset.caseProject || location.pathname.replace(/^.*project-/, "").replace(/\.html$/, "");
  const toc = document.createElement("nav");
  toc.className = "case-toc";
  toc.setAttribute("aria-label", "Case study sections");
  const label = document.createElement("span");
  label.className = "toc-label";
  label.textContent = "JUMP TO";
  toc.appendChild(label);
  sections.forEach((section, index) => {
    const heading = section.querySelector("h2");
    if (!heading) return;
    const id = heading.textContent.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    section.id = id;
    const link = document.createElement("a");
    link.href = "#" + id;
    link.textContent = String(index + 1).padStart(2, "0") + " " + heading.textContent;
    toc.appendChild(link);
    const evidence = document.createElement("a");
    evidence.className = "section-evidence-link";
    evidence.href = "build-with-evidence.html#" + encodeURIComponent(slug) + "&section=" + encodeURIComponent(id);
    evidence.textContent = "↗ Supporting documents & evidence";
    section.appendChild(evidence);
  });
  const hero = document.querySelector(".case-hero");
  if (hero) hero.insertAdjacentElement("afterend", toc);
  const aside = document.querySelector(".case-aside");
  if (aside) {
    const p = document.createElement("p");
    const a = document.createElement("a");
    a.href = "build-with-evidence.html#" + encodeURIComponent(slug);
    a.textContent = "Open this project’s evidence library ↗";
    p.appendChild(a);
    aside.appendChild(p);
  }
})();