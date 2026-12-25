const courses = [
  { id: 1, title: "HTML & CSS Foundations", level: "Beginner", dur: "6h", projects: 2, desc: "Semantic markup, modern CSS, flexbox, grid and responsive layouts. You finish with a deployed landing page." },
  { id: 2, title: "JavaScript for the Browser", level: "Beginner", dur: "8h", projects: 3, desc: "Variables, functions, DOM, events and fetch. You build an interactive widget and a small app." },
  { id: 3, title: "Git & Deployment", level: "Beginner", dur: "3h", projects: 1, desc: "Version control, branches, pull requests and shipping to a live URL with GitHub Pages." },
  { id: 4, title: "React Components", level: "Intermediate", dur: "10h", projects: 3, desc: "Components, props, state and hooks. You build a multi-page app with routing." },
  { id: 5, title: "Styling Systems", level: "Intermediate", dur: "6h", projects: 2, desc: "Design tokens, responsive type, motion and accessibility. You restyle an existing app." },
  { id: 6, title: "Data & APIs", level: "Intermediate", dur: "7h", projects: 2, desc: "REST, fetch, async/await and error states. You connect a real API to your UI." },
  { id: 7, title: "Three.js Basics", level: "Advanced", dur: "9h", projects: 2, desc: "Scenes, cameras, lights and a small interactive 3D object. You ship a 3D hero." },
  { id: 8, title: "Performance & SEO", level: "Advanced", dur: "5h", projects: 1, desc: "Core Web Vitals, bundle splitting, lazy loading and metadata. You audit and fix a real site." },
  { id: 9, title: "TypeScript Essentials", level: "Advanced", dur: "8h", projects: 2, desc: "Types, interfaces and generics in a React project. You migrate a JS codebase." },
  { id: 10, title: "Accessibility in Practice", level: "Intermediate", dur: "5h", projects: 1, desc: "Keyboard, screen readers, contrast and ARIA. You audit and fix an app." },
  { id: 11, title: "Motion & Animation", level: "Advanced", dur: "6h", projects: 2, desc: "CSS transitions, keyframes and scroll-driven motion. You animate a landing page." },
  { id: 12, title: "Capstone: Ship a Product", level: "Advanced", dur: "12h", projects: 1, desc: "Plan, build, test and deploy a small product end to end. Reviewed by an instructor." },
];

const chips = document.getElementById("chips");
const list = document.getElementById("list");
const count = document.getElementById("count");
const empty = document.getElementById("empty");
const reset = document.getElementById("reset");

function render(level) {
  const filtered = level === "all" ? courses : courses.filter((c) => c.level === level);
  list.innerHTML = filtered.map((c) => `
    <article class="course">
      <div class="course-top">
        <span class="course-level">${c.level}</span>
        <span class="course-dur">${c.dur} · ${c.projects} project${c.projects > 1 ? "s" : ""}</span>
      </div>
      <h3>${c.title}</h3>
      <p>${c.desc}</p>
      <div class="course-meta"><span><b>Level</b> ${c.level}</span><span><b>Duration</b> ${c.dur}</span></div>
    </article>
  `).join("");
  count.textContent = `${filtered.length} course${filtered.length === 1 ? "" : "s"}`;
  empty.hidden = filtered.length !== 0;
}

chips.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  chips.querySelectorAll(".chip").forEach((b) => {
    b.classList.remove("is-active");
    b.setAttribute("aria-pressed", "false");
  });
  btn.classList.add("is-active");
  btn.setAttribute("aria-pressed", "true");
  render(btn.dataset.level);
});

reset?.addEventListener("click", () => {
  chips.querySelector('[data-level="all"]').click();
});

// header scroll
const bar = document.getElementById("bar");
const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 16);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// burger
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
burger?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  burger.setAttribute("aria-expanded", String(open));
});
nav?.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  nav.classList.remove("open");
  burger?.setAttribute("aria-expanded", "false");
}));

// form
const form = document.getElementById("form");
const done = document.getElementById("formDone");
form?.addEventListener("submit", (e) => {
  e.preventDefault();
  let ok = true;
  const name = form.querySelector("#name");
  const email = form.querySelector("#email");
  const nameField = name.closest(".field");
  const emailField = email.closest(".field");
  nameField.classList.remove("bad");
  emailField.classList.remove("bad");
  if (!name.value.trim()) { nameField.classList.add("bad"); ok = false; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { emailField.classList.add("bad"); ok = false; }
  if (!ok) return;
  done.hidden = false;
  done.innerHTML = `<b>Message received (demo).</b> This form sends nothing — in a real build it would reach hello@devmaster.example.`;
  form.reset();
});

render("all");
