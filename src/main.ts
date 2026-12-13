import "./style.css";

// Tabs: click + keyboard (roving tabindex), ARIA synced
const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>("#tabs .tab-btn"));
const panels = Array.from(document.querySelectorAll<HTMLElement>(".tab-panel"));

function activate(btn: HTMLButtonElement, focus = false) {
  const target = btn.dataset.target;
  tabs.forEach((b) => {
    const on = b === btn;
    b.setAttribute("data-active", String(on));
    b.setAttribute("aria-selected", String(on));
    b.tabIndex = on ? 0 : -1;
  });
  panels.forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== target));
  if (focus) btn.focus();
}

tabs.forEach((btn, i) => {
  btn.addEventListener("click", () => activate(btn));
  btn.addEventListener("keydown", (e) => {
    const last = tabs.length - 1;
    let idx: number | null = null;
    if (e.key === "ArrowRight") idx = i === last ? 0 : i + 1;
    else if (e.key === "ArrowLeft") idx = i === 0 ? last : i - 1;
    else if (e.key === "Home") idx = 0;
    else if (e.key === "End") idx = last;
    if (idx !== null) {
      e.preventDefault();
      activate(tabs[idx], true);
    }
  });
});

// Mobile navigation
const navToggle = document.getElementById("nav-toggle");
const mobileNav = document.getElementById("mobile-nav");
if (navToggle && mobileNav) {
  const linkList = mobileNav.querySelectorAll("a");
  const setOpen = (open: boolean) => {
    mobileNav.classList.toggle("hidden", !open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "关闭导航菜单" : "打开导航菜单");
  };
  navToggle.addEventListener("click", () => setOpen(mobileNav.classList.contains("hidden")));
  linkList.forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileNav.classList.contains("hidden")) {
      setOpen(false);
      navToggle.focus();
    }
  });
}

// Smooth scroll for anchor links (native CSS smooth + JS fallback for older engines)
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href")!.slice(1);
    if (!id) return;
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      history.replaceState(null, "", `#${id}`);
    }
  });
});
