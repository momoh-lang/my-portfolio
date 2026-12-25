/* ORIGIN ROAST — catalogue, product sheet, cart and demo checkout. */
(() => {
  "use strict";

  const IMG = (id, w = 900) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const PRODUCTS = [
    {
      id: "halcyon",
      name: "Halcyon",
      roast: "Light",
      origin: "Ethiopia · Yirgacheffe · 1 900 m",
      notes: "Jasmine, white peach, clean finish.",
      desc: "Washed Yirgacheffe, roasted light enough to keep the florals. Best as a filter; it also opens up nicely as a slow espresso after a week of rest.",
      price: 240,
      lot: "LOT 014",
      img: "1495474472287-4d71bcdd2085",
      alt: "Coffee cups with latte art held together"
    },
    {
      id: "ember-line",
      name: "Ember Line",
      roast: "Medium",
      origin: "Brazil · Cerrado · 1 100 m",
      notes: "Hazelnut, cocoa, brown sugar.",
      desc: "A pulped natural Brazil that behaves well in every brewer. It is the bag we keep on the bar for people who just want a good cup without a lecture.",
      price: 210,
      lot: "LOT 015",
      img: "1447933601403-0c6688de566e",
      alt: "Roasted coffee beans spread across the frame"
    },
    {
      id: "midnight-ledger",
      name: "Midnight Ledger",
      roast: "Dark",
      origin: "Colombia · Huila · 1 650 m",
      notes: "Dark chocolate, molasses, low acidity.",
      desc: "Roasted further into the second crack for a shorter, sweeter cup. Built for milk drinks and for people who take their coffee seriously at 7am.",
      price: 220,
      lot: "LOT 016",
      img: "1509042239860-f550ce710b93",
      alt: "Three flat white coffees on a wooden table"
    },
    {
      id: "daybreak",
      name: "Daybreak",
      roast: "Medium",
      origin: "House blend · Brazil + Colombia",
      notes: "Toffee, orange peel, round body.",
      desc: "Our everyday blend: 70% Brazil for body, 30% Colombia for lift. Designed to be forgiving with a home grinder and a cheap scale.",
      price: 190,
      lot: "LOT 017",
      img: "1442512595331-e89e73853f31",
      alt: "Pour-over brewing with a gooseneck kettle"
    },
    {
      id: "guji",
      name: "Guji Lot Seven",
      roast: "Light",
      origin: "Ethiopia · Guji · 2 050 m",
      notes: "Bergamot, apricot, tea-like body.",
      desc: "A small lot from a single washing station. Twelve bags only. If it sells out, it does not come back until next season.",
      price: 260,
      lot: "LOT 018",
      img: "1495474472287-4d71bcdd2085",
      alt: "Coffee served in small ceramic cups"
    },
    {
      id: "nocturne",
      name: "Nocturne",
      roast: "Decaf",
      origin: "Colombia · Sugarcane decaf · 1 500 m",
      notes: "Cocoa nib, plum, soft finish.",
      desc: "Sugarcane decaffeination, no solvents. Roasted to the same profile as Midnight Ledger so it still tastes like coffee, not a compromise.",
      price: 230,
      lot: "LOT 019",
      img: "1447933601403-0c6688de566e",
      alt: "Close view of dark roasted coffee beans"
    }
  ];

  const WEIGHTS = [
    { id: "250", label: "250 g", factor: 0 },
    { id: "500", label: "500 g", factor: 0.45 }
  ];
  const GRINDS = [
    { id: "bean", label: "Whole bean" },
    { id: "filter", label: "Filter" },
    { id: "espresso", label: "Espresso" },
    { id: "moka", label: "Moka" }
  ];

  const STORE = "origin.cart.v2";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const nf = new Intl.NumberFormat("en-GB");
  const money = (v) => `EGP ${nf.format(v)}`;

  const state = { roast: "all", sort: "default" };
  let cart = load();
  let lastFocused = null;
  let toastTimer = null;

  function load() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE) || "[]");
      return Array.isArray(raw) ? raw.filter((l) => l && typeof l.id === "string" && l.qty > 0) : [];
    } catch {
      return [];
    }
  }

  function save() {
    try {
      localStorage.setItem(STORE, JSON.stringify(cart));
    } catch {
      /* ignore storage failures */
    }
  }

  const find = (id) => PRODUCTS.find((p) => p.id === id);

  function weightFactor(weightId) {
    return (WEIGHTS.find((w) => w.id === weightId) || WEIGHTS[0]).factor;
  }

  function linePrice(line) {
    const product = find(line.id);
    if (!product) return 0;
    return Math.round(product.price * (1 + weightFactor(line.weight))) * line.qty;
  }

  function totals() {
    const subtotal = cart.reduce((sum, line) => sum + linePrice(line), 0);
    return { subtotal, count: cart.reduce((sum, l) => sum + l.qty, 0) };
  }

  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* catalogue */
  function renderGrid() {
    let items = PRODUCTS.filter((p) => state.roast === "all" || p.roast === state.roast);
    if (state.sort === "low") items = [...items].sort((a, b) => a.price - b.price);
    if (state.sort === "high") items = [...items].sort((a, b) => b.price - a.price);

    $("#grid").innerHTML = items.map((p, i) => `
      <button class="product" type="button" data-open="${p.id}" style="animation-delay:${i * 45}ms" aria-label="${escape(p.name)}, ${money(p.price)}, open details">
        <span class="product-img">
          <span class="roast-badge">${p.roast}</span>
          <img src="${IMG(p.img)}" alt="${escape(p.alt)}" loading="lazy" width="900" height="760">
        </span>
        <span class="product-name"><h3>${escape(p.name)}</h3><span class="price">${money(p.price)}</span></span>
        <span class="product-origin">${escape(p.origin)}</span>
        <span class="product-notes">${escape(p.notes)}</span>
        <span class="product-cta">View bag <span aria-hidden="true">→</span></span>
      </button>
    `).join("");

    $("#empty").hidden = items.length > 0;
    $("#result").textContent = `${items.length} ${items.length === 1 ? "lot" : "lots"} shown`;
  }

  /* product sheet */
  function openSheet(id) {
    const p = find(id);
    if (!p) return;
    lastFocused = document.activeElement;
    let weight = "250";
    let qty = 1;

    $("#sheetBody").innerHTML = `
      <div class="sheet-media">
        <img src="${IMG(p.img, 1000)}" alt="${escape(p.alt)}" width="1000" height="1000">
        <button class="close sheet-close" type="button" data-close-sheet aria-label="Close">✕</button>
      </div>
      <div class="sheet-copy">
        <p class="sheet-origin">${p.lot} · ${p.roast} roast</p>
        <h2 id="sheetTitle">${escape(p.name)}</h2>
        <p class="sheet-origin">${escape(p.origin)}</p>
        <p class="sheet-desc">${escape(p.desc)}</p>

        <form id="addForm">
          <fieldset class="opt-group">
            <legend>Weight</legend>
            <div class="opt-row">
              ${WEIGHTS.map((w, i) => `<label class="opt"><input type="radio" name="weight" value="${w.id}" ${i === 0 ? "checked" : ""}>${w.label}</label>`).join("")}
            </div>
          </fieldset>
          <fieldset class="opt-group">
            <legend>Grind</legend>
            <div class="opt-row">
              ${GRINDS.map((g, i) => `<label class="opt"><input type="radio" name="grind" value="${g.id}" ${i === 0 ? "checked" : ""}>${g.label}</label>`).join("")}
            </div>
          </fieldset>
          <div class="sheet-foot">
            <div class="step" role="group" aria-label="Quantity">
              <button type="button" data-step="-1" aria-label="Decrease quantity">−</button>
              <span id="qty">1</span>
              <button type="button" data-step="1" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn" type="submit">Add · <span id="sheetPrice">${money(p.price)}</span></button>
          </div>
        </form>
        <p class="demo" style="text-align:left;margin-top:12px">Roast date printed on every bag. Demo shop: no payment is taken.</p>
      </div>
    `;

    const sheet = $("#sheet");
    sheet.showModal();
    $("[data-close-sheet]", sheet).focus();

    const form = $("#addForm", sheet);
    const update = () => {
      weight = form.querySelector('input[name="weight"]:checked').value;
      $("#qty", sheet).textContent = nf.format(qty);
      $("#sheetPrice", sheet).textContent = money(Math.round(p.price * (1 + weightFactor(weight))) * qty);
    };

    form.addEventListener("change", update);
    $$("[data-step]", sheet).forEach((b) => b.addEventListener("click", () => {
      qty = Math.max(1, Math.min(20, qty + Number(b.dataset.step)));
      update();
    }));

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const grind = form.querySelector('input[name="grind"]:checked').value;
      addToCart({ id: p.id, weight, grind, qty });
      sheet.close();
      openCart();
    });

    sheet.addEventListener("close", () => {
      if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
    }, { once: true });
  }

  /* cart */
  function addToCart(line) {
    const key = (l) => `${l.id}|${l.weight}|${l.grind}`;
    const existing = cart.find((l) => key(l) === key(line));
    if (existing) existing.qty = Math.min(20, existing.qty + line.qty);
    else cart.push(line);
    save();
    renderCart();
    toast(`Added: ${find(line.id)?.name || "coffee"}`);
  }

  function renderCart() {
    const t = totals();
    $("#cartCount").textContent = nf.format(t.count);
    $("#subtotal").textContent = money(t.subtotal);
    $("#total").textContent = money(t.subtotal);
    $("#cartFoot").hidden = cart.length === 0;

    if (!cart.length) {
      $("#cartBody").innerHTML = `
        <div class="cart-empty">
          <h3>Nothing in the bag yet.</h3>
          <p>Pick a lot and we will hold it until Wednesday.</p>
          <button class="btn btn-small" type="button" id="emptyShop">Open the roast list</button>
        </div>`;
      $("#emptyShop").addEventListener("click", () => {
        closeCart();
        $("#shop").scrollIntoView({ behavior: "smooth" });
      });
      return;
    }

    $("#cartBody").innerHTML = cart.map((line, i) => {
      const p = find(line.id);
      if (!p) return "";
      const weightLabel = (WEIGHTS.find((w) => w.id === line.weight) || WEIGHTS[0]).label;
      const grindLabel = (GRINDS.find((g) => g.id === line.grind) || GRINDS[0]).label;
      return `
        <article class="cart-line">
          <img src="${IMG(p.img, 200)}" alt="" width="60" height="72" loading="lazy">
          <div>
            <h3>${escape(p.name)}</h3>
            <p>${weightLabel} · ${grindLabel}</p>
            <div class="step" role="group" aria-label="Quantity for ${escape(p.name)}">
              <button type="button" data-qty="${i}" data-delta="-1" aria-label="Decrease">−</button>
              <span>${nf.format(line.qty)}</span>
              <button type="button" data-qty="${i}" data-delta="1" aria-label="Increase">+</button>
            </div>
            <button class="remove" type="button" data-remove="${i}">Remove</button>
          </div>
          <span class="line-price">${money(linePrice(line))}</span>
        </article>`;
    }).join("");

    $$("[data-qty]", $("#cartBody")).forEach((b) => b.addEventListener("click", () => {
      const line = cart[Number(b.dataset.qty)];
      if (!line) return;
      line.qty = Math.min(20, line.qty + Number(b.dataset.delta));
      if (line.qty <= 0) cart.splice(Number(b.dataset.qty), 1);
      save();
      renderCart();
    }));
    $$("[data-remove]", $("#cartBody")).forEach((b) => b.addEventListener("click", () => {
      cart.splice(Number(b.dataset.remove), 1);
      save();
      renderCart();
      toast("Removed from the bag");
    }));
  }

  function openCart() {
    const drawer = $("#cart");
    if (!drawer.hidden) return;
    lastFocused = document.activeElement;
    drawer.hidden = false;
    document.body.classList.add("locked");
    $("#cartTitle").setAttribute("tabindex", "-1");
    $("#cartTitle").focus();
    document.addEventListener("keydown", esc);
  }

  function closeCart() {
    const drawer = $("#cart");
    if (drawer.hidden) return;
    drawer.hidden = true;
    document.body.classList.remove("locked");
    document.removeEventListener("keydown", esc);
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
  }

  function esc(event) {
    if (event.key === "Escape") closeCart();
  }

  function checkout() {
    if (!cart.length) return;
    const t = totals();
    const code = `OR-${Date.now().toString(36).slice(-5).toUpperCase()}`;
    const lines = cart.map((line) => {
      const p = find(line.id);
      return `<div><span>${escape(p.name)} × ${nf.format(line.qty)}</span><span>${money(linePrice(line))}</span></div>`;
    }).join("");

    $("#cartBody").innerHTML = `
      <div class="order-done">
        <div class="order-code">${code}</div>
        <h3>Demo order recorded</h3>
        <p>This is a front-end demonstration. No coffee is reserved, no payment is taken, and nothing left your browser.</p>
        <div class="order-lines">${lines}<div><strong>Total</strong><strong>${money(t.subtotal)}</strong></div></div>
        <button class="btn btn-block" type="button" id="again">Back to the shop</button>
      </div>`;

    $("#cartFoot").hidden = true;
    cart = [];
    save();
    $("#cartCount").textContent = "0";
    $("#again").addEventListener("click", () => {
      closeCart();
      renderCart();
      $("#shop").scrollIntoView({ behavior: "smooth" });
    });
  }

  function toast(message) {
    const el = $("#toast");
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
  }

  /* events */
  $("#grid").addEventListener("click", (event) => {
    const card = event.target.closest("[data-open]");
    if (card) openSheet(card.dataset.open);
  });
  $(".visit-card").addEventListener("click", (event) => {
    const button = event.target.closest("[data-open]");
    if (button) openSheet(button.dataset.open);
  });

  $$(".chip").forEach((chip) => chip.addEventListener("click", () => {
    state.roast = chip.dataset.roast;
    $$(".chip").forEach((b) => {
      const active = b === chip;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderGrid();
  }));

  $("#sort").addEventListener("change", (event) => {
    state.sort = event.target.value;
    renderGrid();
  });

  $("#reset").addEventListener("click", () => {
    state.roast = "all";
    $$(".chip").forEach((b) => {
      const active = b.dataset.roast === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderGrid();
  });

  $("#cartBtn").addEventListener("click", openCart);
  $("#checkout").addEventListener("click", checkout);
  $$("[data-close]", $("#cart")).forEach((n) => n.addEventListener("click", closeCart));
  $("#sheet").addEventListener("click", (event) => {
    if (event.target === $("#sheet") || event.target.closest("[data-close-sheet]")) $("#sheet").close();
  });

  const head = $("#head");
  window.addEventListener("scroll", () => head.classList.toggle("is-scrolled", window.scrollY > 6), { passive: true });

  $("#burger").addEventListener("click", () => {
    const nav = $("#nav");
    const open = nav.classList.toggle("is-open");
    $("#burger").setAttribute("aria-expanded", String(open));
    $("#burger").setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("#nav a").forEach((a) => a.addEventListener("click", () => {
    $("#nav").classList.remove("is-open");
    $("#burger").setAttribute("aria-expanded", "false");
  }));

  renderGrid();
  renderCart();
})();
