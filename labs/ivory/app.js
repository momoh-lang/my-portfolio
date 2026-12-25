/* IVORY CLINIC — accordions, service list and a validated demo appointment form. */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* service accordions */
  $$(".service-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const body = document.getElementById(toggle.getAttribute("aria-controls"));
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      if (body) body.hidden = open;
    });
  });

  /* FAQ accordions */
  $$(".acc-item button").forEach((button) => {
    button.addEventListener("click", () => {
      const body = button.nextElementSibling;
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      if (body) body.hidden = open;
    });
  });

  /* header */
  const head = $("#head");
  const onScroll = () => head.classList.toggle("scrolled", window.scrollY > 6);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  const nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", nav).forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  }));

  /* form */
  const form = $("#bookForm");
  const done = $("#done");
  const fields = {
    name: { el: $("#name"), ok: (v) => v.trim().length >= 2, msg: "Please enter your name." },
    email: { el: $("#email"), ok: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), msg: "Please enter a valid email address." },
    service: { el: $("#service"), ok: (v) => v !== "", msg: "Please choose a reason for the visit." }
  };

  function validate() {
    let firstBad = null;
    Object.entries(fields).forEach(([key, field]) => {
      const good = field.ok(field.el.value);
      field.el.closest(".field").classList.toggle("bad", !good);
      $(`[data-for="${key}"]`, form).textContent = good ? "" : field.msg;
      if (!good && !firstBad) firstBad = field.el;
    });
    return firstBad;
  }

  Object.values(fields).forEach((field) => {
    field.el.addEventListener("input", () => {
      if (field.el.closest(".field").classList.contains("bad")) validate();
    });
    field.el.addEventListener("change", () => {
      if (field.el.closest(".field").classList.contains("bad")) validate();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const bad = validate();
    if (bad) {
      bad.focus();
      return;
    }
    const name = fields.name.el.value.trim();
    const when = $("#when").value.toLowerCase();
    done.hidden = false;
    done.innerHTML = `<b>Request validated (demo).</b><br>Thank you, ${name}. A ${when} appointment request was checked in the browser only. Nothing was sent, booked or stored.`;
    form.reset();
    done.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
})();
