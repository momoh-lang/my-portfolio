/* FORM STUDIO — expanding project rows, header state and mobile menu. */
(() => {
  "use strict";

  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const rows = $$(".project-row");

  rows.forEach((row) => {
    row.addEventListener("click", () => {
      const panel = document.getElementById(row.getAttribute("aria-controls"));
      const open = row.getAttribute("aria-expanded") === "true";
      row.setAttribute("aria-expanded", String(!open));
      if (panel) panel.hidden = open;

      // keep one project open at a time
      if (!open) {
        rows.forEach((other) => {
          if (other === row) return;
          const otherPanel = document.getElementById(other.getAttribute("aria-controls"));
          other.setAttribute("aria-expanded", "false");
          if (otherPanel) otherPanel.hidden = true;
        });
      }
    });
  });

  const head = document.getElementById("head");
  const onScroll = () => head.classList.toggle("scrolled", window.scrollY > 6);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = document.getElementById("burger");
  const nav = document.getElementById("nav");
  const closeNav = () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open menu");
  };

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  $$("a", nav).forEach((link) => link.addEventListener("click", closeNav));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });
})();
