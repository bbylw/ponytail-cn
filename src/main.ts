import "./style.css";

// Tab system (install section)
const tabs = document.querySelectorAll<HTMLButtonElement>("#tabs .tab-btn");
const panels = document.querySelectorAll<HTMLElement>(".tab-panel");
tabs.forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.target;
    tabs.forEach((b) => b.setAttribute("data-active", "false"));
    btn.setAttribute("data-active", "true");
    panels.forEach((p) => {
      p.classList.toggle("hidden", p.dataset.panel !== target);
    });
  });
});

// Smooth scroll for anchor links
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href")!.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});
