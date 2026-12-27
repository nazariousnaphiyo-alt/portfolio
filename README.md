# Nazarious Naphiyo — Engineering Portfolio (Version 9)

A responsive engineering portfolio for a Biomedical Engineering student at the Malawi University of Business and Applied Sciences (MUBAS). Version 9 adds a warm green-and-gold visual system, clearer project calls to action, dedicated technical case studies, section navigation and a central project evidence library.

## Website structure
- `index.html` — portfolio homepage, profile, skills, engineering approach, projects, experience and contact.
- `styles.css` — responsive visual system and components.
- `script.js` — homepage navigation and interactive skills.
- `case-study.js` — case-study section navigation and section-specific evidence links.
- `evidence.html` — central evidence library and PDF viewer.
- `project-moms.html` — MOMS neonatal incubator prototype.
- `project-acoustic.html` — abdominal acoustic monitoring concept.
- `project-iv-monitor.html` — IV fluid monitoring working prototype.
- `project-water-controller.html` — automated water-level controller prototype.
- `project-vaccine-cooler.html` — vaccine cooling box design exploration.
- `project-voltix.html` — Voltix crop-drying concept.
- `project-temperature-uniformity.html` — reusable temperature-uniformity breakout module.

## Evidence library
Each case-study section links to its corresponding evidence area. When supporting PDFs are added, link them using:
`evidence.html?file=evidence/<project>/<document>.pdf`

Suggested evidence folders:
- `evidence/moms/`
- `evidence/acoustic/`
- `evidence/iv-monitor/`
- `evidence/water-controller/`
- `evidence/vaccine-cooler/`
- `evidence/voltix/`
- `evidence/temperature-uniformity/`

Use `Pictures/` or `Pics/` for photographs and `Schematics/` for circuit diagrams when the project files are supplied. Do not add placeholder photographs or claim test results that have not been measured.

## Temperature Uniformity Breakout Module
This is a reusable thermal-validation project, not a MOMS-only module.
- Hardware: https://github.com/nazariousnaphiyo-alt/Temperature-Uniformity-Breakout-Module
- Arduino library: https://github.com/nazariousnaphiyo-alt/Temperature-Uniformity-Breakout-Arduino-Library

## Contact
- Email: nazariousnaphiyo@gmail.com
- LinkedIn: https://www.linkedin.com/in/nazarious-naphiyo-a3806524b/
- GitHub: https://github.com/nazariousnaphiyo-alt

## Publishing
GitHub Pages should publish from the `main` branch, root folder. All linked HTML, CSS and JavaScript files must remain in the repository root unless their paths are updated in the pages.
