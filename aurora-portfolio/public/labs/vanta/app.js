/* VANTA ESTATES — filters, gallery and demo enquiry form. */
(() => {
  "use strict";

  const IMG = (id, w = 1200) =>
    `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  const LISTINGS = [
    {
      id: "palm-house",
      number: "01",
      name: "Palm House",
      type: "Villa",
      place: "New Cairo · Fifth Settlement",
      beds: 5, baths: 5, area: "620 m²", year: 2024,
      price: 18500000,
      status: "Concept listing",
      desc: "A timber-clad house arranged around a mature tree. Living spaces open to a shaded court; the private wing sits above the garage, away from the street.",
      images: [
        { id: "1600585154340-be6161a56a0c", alt: "Timber and glass house lit at dusk" },
        { id: "1600607687939-ce8a6c25118c", alt: "Living room with timber wall and grey sofa" },
        { id: "1600566753086-00f18fb6b3ea", alt: "Bright living room with glass walls and stairs" }
      ]
    },
    {
      id: "terrace-penthouse",
      number: "02",
      name: "The Terrace Penthouse",
      type: "Penthouse",
      place: "Sheikh Zayed · West Cairo",
      beds: 3, baths: 3, area: "310 m²", year: 2023,
      price: 12800000,
      status: "Concept listing",
      desc: "One floor, three exposures. The plan keeps services on a single spine so the living room reads as one continuous terrace from kitchen to skyline.",
      images: [
        { id: "1600607687939-ce8a6c25118c", alt: "Open living room with timber feature wall" },
        { id: "1600210492486-724fe5c67fb0", alt: "Minimal living room with a wide window" },
        { id: "1600566753086-00f18fb6b3ea", alt: "Stair and living room with daylight" }
      ]
    },
    {
      id: "whitewater-villa",
      number: "03",
      name: "Whitewater Villa",
      type: "Villa",
      place: "North Coast · Sidi Heneish",
      beds: 6, baths: 6, area: "780 m²", year: 2025,
      price: 26000000,
      status: "Concept listing",
      desc: "A white frame over water. Deep terraces shade the glass, and the pool court is cut into the plot so the sea reads from the upper floor, not the road.",
      images: [
        { id: "1613490493576-7fde63acd811", alt: "White modern villa with pool" },
        { id: "1512917774080-9991f1c4c750", alt: "Contemporary villa exterior" },
        { id: "1600585154340-be6161a56a0c", alt: "House at dusk with warm interior light" }
      ]
    },
    {
      id: "court-house",
      number: "04",
      name: "Court House",
      type: "Townhouse",
      place: "Maadi · Cairo",
      beds: 4, baths: 4, area: "280 m²", year: 2022,
      price: 9400000,
      status: "Concept listing",
      desc: "A narrow plot handled properly: a central court brings light to the middle of the plan, and every main room borrows from it.",
      images: [
        { id: "1600566753086-00f18fb6b3ea", alt: "Light living room beside a stair" },
        { id: "1600210492486-724fe5c67fb0", alt: "Living room with minimal furniture" },
        { id: "1600607687939-ce8a6c25118c", alt: "Open plan living room with wood panelling" }
      ]
    },
    {
      id: "line-house",
      number: "05",
      name: "Line House",
      type: "Villa",
      place: "6th of October · Giza",
      beds: 4, baths: 4, area: "430 m²", year: 2024,
      price: 14200000,
      status: "Concept listing",
      desc: "Two long volumes offset by one metre. The gap becomes a shaded corridor, and the house stays cool without depending on air conditioning alone.",
      images: [
        { id: "1512917774080-9991f1c4c750", alt: "Modern two-storey house exterior" },
        { id: "1600585154340-be6161a56a0c", alt: "Timber house with large glazing" },
        { id: "1613490493576-7fde63acd811", alt: "White villa with pool at midday" }
      ]
    },
    {
      id: "roof-garden",
      number: "06",
      name: "Roof Garden Penthouse",
      type: "Penthouse",
      place: "Zamalek · Cairo",
      beds: 3, baths: 2, area: "240 m²", year: 2021,
      price: 11600000,
      status: "Concept listing",
      desc: "An older building, a careful top-floor conversion. The roof is treated as a room: soil depth, drainage, and a stair that lands under open sky.",
      images: [
        { id: "1600210492486-724fe5c67fb0", alt: "Calm living room with large glazing" },
        { id: "1600607687939-ce8a6c25118c", alt: "Living room with wood wall and soft seating" },
        { id: "1600566753086-00f18fb6b3ea", alt: "Interior with staircase and glass wall" }
      ]
    }
  ];

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const nf = new Intl.NumberFormat("en-GB");

  const list = $("#list");
  const count = $("#count");
  const empty = $("#empty");
  const beds = $("#beds");
  const chips = $$(".chip", $("#chips"));
  const modal = $("#modal");
  const modalBody = $("#modalBody");

  let type = "all";
  let minBeds = 0;
  let lastFocused = null;

  const price = (value) => `EGP ${nf.format(value)}`;

  function render() {
    const items = LISTINGS.filter((item) => {
      const okType = type === "all" || item.type === type;
      const okBeds = item.beds >= minBeds;
      return okType && okBeds;
    });

    list.innerHTML = items.map((item, index) => `
      <article class="listing" style="animation-delay:${index * 55}ms">
        <div class="listing-img">
          <span class="status">${item.status}</span>
          <img src="${IMG(item.images[0].id, 900)}" alt="${item.images[0].alt}" loading="lazy" width="900" height="560">
        </div>
        <div class="listing-body">
          <div class="listing-top"><span>${item.number} / ${item.type}</span><span>${item.area}</span></div>
          <h3>${item.name}</h3>
          <p class="place">${item.place}</p>
          <ul class="specs">
            <li>${item.beds} bedrooms</li>
            <li>${item.baths} bathrooms</li>
            <li>Built ${item.year}</li>
          </ul>
          <div class="listing-foot">
            <span class="price">${price(item.price)}<small>GUIDE</small></span>
            <button class="view" type="button" data-open="${item.id}">View residence</button>
          </div>
        </div>
      </article>
    `).join("");

    empty.hidden = items.length > 0;
    count.textContent = items.length === LISTINGS.length
      ? `${LISTINGS.length} residences`
      : `${items.length} of ${LISTINGS.length} residences`;
  }

  function openListing(id) {
    const item = LISTINGS.find((entry) => entry.id === id);
    if (!item) return;
    lastFocused = document.activeElement;

    modalBody.innerHTML = `
      <button class="close" type="button" data-close aria-label="Close">✕</button>
      <div class="modal-grid">
        <div>
          <div class="gallery-main">
            <img id="galleryMain" src="${IMG(item.images[0].id, 1200)}" alt="${item.images[0].alt}" width="1200" height="800">
          </div>
          <div class="thumbs" role="group" aria-label="Gallery">
            ${item.images.map((image, i) => `
              <button type="button" data-thumb="${i}" class="${i === 0 ? "is-active" : ""}" aria-label="Image ${i + 1}: ${image.alt}">
                <img src="${IMG(image.id, 300)}" alt="" loading="lazy">
              </button>
            `).join("")}
          </div>
        </div>
        <div>
          <p class="modal-kicker">${item.number} / ${item.type} · ${item.status}</p>
          <h2 id="modalTitle">${item.name}</h2>
          <p class="modal-place">${item.place}</p>
          <p class="modal-desc">${item.desc}</p>
          <dl class="modal-specs">
            <div><dt>Bedrooms</dt><dd>${item.beds}</dd></div>
            <div><dt>Bathrooms</dt><dd>${item.baths}</dd></div>
            <div><dt>Internal area</dt><dd>${item.area}</dd></div>
            <div><dt>Built</dt><dd>${item.year}</dd></div>
          </dl>
          <p class="modal-price">${price(item.price)}</p>
          <a class="btn" href="#enquire" data-enquire="${item.name}">Request a viewing</a>
          <p class="modal-note">Fictional listing created for this design concept. No real property or transaction is represented.</p>
        </div>
      </div>
    `;

    modal.showModal();
    $(".close", modalBody).focus();

    $$("[data-thumb]", modalBody).forEach((button) => {
      button.addEventListener("click", () => {
        const image = item.images[Number(button.dataset.thumb)];
        $("#galleryMain", modalBody).src = IMG(image.id, 1200);
        $("#galleryMain", modalBody).alt = image.alt;
        $$("[data-thumb]", modalBody).forEach((b) => b.classList.toggle("is-active", b === button));
      });
    });

    $("[data-enquire]", modalBody).addEventListener("click", (event) => {
      pendingProperty = item.name;
      modal.close();
    });
  }

  function closeModal() {
    modal.close();
    if (lastFocused && document.contains(lastFocused)) lastFocused.focus();
  }

  let pendingProperty = "";

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      type = chip.dataset.type;
      chips.forEach((b) => {
        const active = b === chip;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      render();
    });
  });

  beds.addEventListener("change", () => {
    minBeds = Number(beds.value);
    render();
  });

  $("#reset").addEventListener("click", () => {
    type = "all";
    minBeds = 0;
    beds.value = "0";
    chips.forEach((b) => {
      const active = b.dataset.type === "all";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    render();
  });

  list.addEventListener("click", (event) => {
    const button = event.target.closest("[data-open]");
    if (button) openListing(button.dataset.open);
  });

  modal.addEventListener("click", (event) => {
    if (event.target === modal || event.target.closest("[data-close]")) closeModal();
  });
  modal.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeModal();
  });

  /* form */
  const form = $("#form");
  const propertySelect = $("#property");
  propertySelect.innerHTML = `<option value="">Choose a residence</option>` +
    LISTINGS.map((item) => `<option value="${item.name}">${item.name} — ${item.place}</option>`).join("") +
    `<option value="Not sure yet">Not sure yet</option>`;

  const formDone = $("#formDone");
  const fields = {
    name: { input: $("#name"), test: (v) => v.trim().length >= 2, message: "Please enter your name." },
    email: { input: $("#email"), test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), message: "Please enter a valid email address." },
    property: { input: propertySelect, test: (v) => v !== "", message: "Please choose a residence." }
  };

  function validate() {
    let firstInvalid = null;
    Object.entries(fields).forEach(([key, field]) => {
      const valid = field.test(field.input.value);
      const wrap = field.input.closest(".field");
      wrap.classList.toggle("has-error", !valid);
      $(`[data-for="${key}"]`, form).textContent = valid ? "" : field.message;
      if (!valid && !firstInvalid) firstInvalid = field.input;
    });
    return firstInvalid;
  }

  Object.values(fields).forEach((field) => {
    field.input.addEventListener("input", () => {
      if (field.input.closest(".field").classList.contains("has-error")) validate();
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const invalid = validate();
    if (invalid) {
      invalid.focus();
      return;
    }
    const name = fields.name.input.value.trim();
    const property = fields.property.input.value;
    formDone.hidden = false;
    formDone.innerHTML = `<b>Request recorded (demo).</b><br>Thank you, ${name}. Your viewing request for <b>${property}</b> was validated in the browser only — nothing was sent and no data was stored.`;
    formDone.scrollIntoView({ behavior: "smooth", block: "nearest" });
    form.reset();
  });

  // prefill from a listing
  modal.addEventListener("close", () => {
    if (pendingProperty) {
      const match = $$("option", propertySelect).find((option) => option.value === pendingProperty);
      if (match) propertySelect.value = match.value;
      pendingProperty = "";
    }
  });

  /* header */
  const bar = $("#bar");
  const onScroll = () => bar.classList.toggle("is-scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const burger = $("#burger");
  const nav = $("#nav");
  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  $$("a", nav).forEach((link) => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    burger.setAttribute("aria-expanded", "false");
  }));

  render();
})();
