/* ===========================================================
   RAKTIM NANDI PORTFOLIO — script.js
   Modular, framework-free JS: nav/scroll, theme, reveals,
   typing effect, gallery/filter, lightbox, details modal, form.
   =========================================================== */
(function () {
  "use strict";

  /* ---------------------------------------------------------
     0. DATA — hotel photo sets & gallery items
     (placeholder art in /assets — swap with real photography)
  --------------------------------------------------------- */
  const HOTEL_SETS = {
    "work-1": {
      hotel: "The Regal Crown Hotel",
      images: [
        { src: "assets/work-1.svg", caption: "Front desk during evening check-in rush" },
        { src: "assets/work-1.svg", caption: "Guest folio review with the duty manager" },
        { src: "assets/work-1.svg", caption: "Lobby lounge, prepared for VIP arrival" }
      ],
      details: {
        title: "The Regal Crown Hotel",
        meta: "Kolkata, West Bengal · Front Office Trainee · Jan – Jun 2025",
        points: [
          "Handled 40+ check-ins per shift during peak season",
          "Cross-trained on the property management system (PMS)",
          "Assisted with guest complaint resolution alongside the duty manager",
          "Supported airport-transfer coordination for arriving guests"
        ]
      }
    },
    "work-2": {
      hotel: "Meridian Grand Hotel",
      images: [
        { src: "assets/work-2.svg", caption: "Room inspection before guest arrival" },
        { src: "assets/work-2.svg", caption: "Linen room stock check" },
        { src: "assets/work-2.svg", caption: "Turndown service preparation" }
      ],
      details: {
        title: "Meridian Grand Hotel",
        meta: "New Delhi · Housekeeping Trainee · Jul – Sep 2025",
        points: [
          "Maintained five-star room inspection checklists across 20+ rooms daily",
          "Managed linen par-stock and amenity replenishment",
          "Performed evening turndown for VIP and long-stay guests",
          "Coordinated room-status updates with the front office team"
        ]
      }
    },
    "work-3": {
      hotel: "Azure Bay Resort",
      images: [
        { src: "assets/work-3.svg", caption: "Table set-up for breakfast service" },
        { src: "assets/work-3.svg", caption: "Buffet replenishment during a banquet" },
        { src: "assets/work-3.svg", caption: "Order coordination with the kitchen pass" }
      ],
      details: {
        title: "Azure Bay Resort",
        meta: "Digha, West Bengal · F&B Service Trainee · Oct – Dec 2025",
        points: [
          "Served an average of 80 covers per meal period",
          "Set up and ran buffet stations for banquet functions",
          "Took food and beverage orders with high accuracy under pressure",
          "Liaised with kitchen staff on special dietary requests"
        ]
      }
    },
    "cert-1": { hotel: "Front Office Operations — Certificate", images: [{ src: "assets/cert-1.svg", caption: "Issued by Institute of Hotel Management, 2025" }] },
    "cert-2": { hotel: "F&B Service Excellence — Certificate", images: [{ src: "assets/cert-2.svg", caption: "Issued by Azure Bay Resort, 2025" }] },
    "cert-3": { hotel: "Housekeeping Standards — Certificate", images: [{ src: "assets/cert-3.svg", caption: "Issued by Meridian Grand Hotel, 2025" }] },
    "cert-4": { hotel: "Industrial Training Completion — Certificate", images: [{ src: "assets/cert-4.svg", caption: "Issued by The Regal Crown Hotel, 2025" }] }
  };

  const GALLERY_ITEMS = [
    { cat: "training", src: "assets/gallery-training-1.svg", caption: "Front office simulation lab", h: 1.25 },
    { cat: "training", src: "assets/gallery-training-2.svg", caption: "Housekeeping practical session", h: 1.5 },
    { cat: "visits", src: "assets/gallery-visit-1.svg", caption: "Heritage property study visit", h: 1.4 },
    { cat: "visits", src: "assets/gallery-visit-2.svg", caption: "Luxury back-of-house tour", h: 1.15 },
    { cat: "events", src: "assets/gallery-event-1.svg", caption: "Inter-college hospitality meet", h: 1.3 },
    { cat: "events", src: "assets/gallery-event-2.svg", caption: "Culinary showcase day", h: 1.5 },
    { cat: "food", src: "assets/gallery-food-1.svg", caption: "Plated fine-dining presentation", h: 1.2 },
    { cat: "food", src: "assets/gallery-food-2.svg", caption: "Dessert course styling", h: 1.45 },
    { cat: "towel", src: "assets/gallery-towel-1.svg", caption: "Swan-fold towel art", h: 1.3 },
    { cat: "towel", src: "assets/gallery-towel-2.svg", caption: "Elephant-fold display piece", h: 1.15 },
    { cat: "certificates", src: "assets/gallery-cert-1.svg", caption: "Departmental training certificate", h: 1.3 },
    { cat: "certificates", src: "assets/gallery-cert-2.svg", caption: "Workshop participation certificate", h: 1.5 }
  ];

  /* ---------------------------------------------------------
     1. THEME TOGGLE (persisted via LocalStorage)
  --------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const THEME_KEY = "rn-portfolio-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    themeToggle.setAttribute("aria-pressed", theme === "dark");
  }
  (function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) { applyTheme(saved); return; }
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(prefersDark ? "dark" : "light");
  })();
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });

  /* ---------------------------------------------------------
     2. NAVBAR: scroll shadow, hamburger, active-link spy
  --------------------------------------------------------- */
  const navbar = document.getElementById("navbar");
  const nav = document.getElementById("nav");
  const hamburger = document.getElementById("hamburger");
  const navLinks = Array.from(document.querySelectorAll(".nav__link"));
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });
  navLinks.forEach((link) =>
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      hamburger.setAttribute("aria-expanded", "false");
    })
  );

  const scrollFill = document.getElementById("scrollFill");
  const scrollFob = document.getElementById("scrollFob");

  function onScroll() {
    const y = window.scrollY;
    navbar.classList.toggle("is-scrolled", y > 40);

    // scroll progress rail
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(1, y / docH) : 0;
    scrollFill.style.height = pct * 100 + "%";
    scrollFob.style.top = pct * 100 + "%";

    // active section spy
    let current = sections[0];
    const probe = y + window.innerHeight * 0.3;
    for (const sec of sections) {
      if (sec.offsetTop <= probe) current = sec;
    }
    navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + current.id));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     3. TYPING EFFECT (hero name)
  --------------------------------------------------------- */
  (function typeEffect() {
    const el = document.getElementById("typeTarget");
    const full = el.textContent.trim();
    el.textContent = "";
    let i = 0;
    function tick() {
      el.textContent = full.slice(0, i);
      i++;
      if (i <= full.length) setTimeout(tick, 85);
    }
    setTimeout(tick, 400);
  })();

  /* ---------------------------------------------------------
     4. SCROLL-REVEAL (fade-up) via IntersectionObserver
  --------------------------------------------------------- */
  const revealEls = document.querySelectorAll("[data-reveal]");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ---------------------------------------------------------
     5. GALLERY — build masonry grid + category filter
  --------------------------------------------------------- */
  const masonry = document.getElementById("masonry");
  const galleryImages = []; // flat list for lightbox navigation across gallery

  GALLERY_ITEMS.forEach((item, idx) => {
    const fig = document.createElement("figure");
    fig.className = "masonry-item";
    fig.dataset.cat = item.cat;
    fig.innerHTML = `
      <button data-gallery-index="${idx}" aria-label="View ${item.caption}">
        <img src="${item.src}" alt="${item.caption}" loading="lazy" width="700" height="700">
      </button>
      <figcaption class="masonry-item__caption">${item.caption}</figcaption>
    `;
    masonry.appendChild(fig);
    galleryImages.push({ src: item.src, caption: item.caption, hotel: "Gallery" });
  });

  const filterChips = document.querySelectorAll(".filter-chip");
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => { c.classList.remove("is-active"); c.setAttribute("aria-selected", "false"); });
      chip.classList.add("is-active");
      chip.setAttribute("aria-selected", "true");
      const filter = chip.dataset.filter;
      document.querySelectorAll(".masonry-item").forEach((item) => {
        const match = filter === "all" || item.dataset.cat === filter;
        item.classList.toggle("is-hidden", !match);
      });
    });
  });

  /* ---------------------------------------------------------
     6. LIGHTBOX — prev/next, ESC, swipe, counter, zoom, lazy
  --------------------------------------------------------- */
  const lightbox = document.getElementById("lightbox");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxHotel = document.getElementById("lightboxHotel");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const lightboxZoom = document.getElementById("lightboxZoom");

  let currentSet = [];
  let currentHotelName = "";
  let currentIndex = 0;

  function openLightbox(set, hotelName, startIndex) {
    currentSet = set;
    currentHotelName = hotelName;
    currentIndex = startIndex || 0;
    renderLightbox();
    lightbox.classList.add("is-open");
    lightboxBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightboxBackdrop.classList.remove("is-open");
    lightboxImg.classList.remove("is-zoomed");
    document.body.style.overflow = "";
  }
  function renderLightbox() {
    const item = currentSet[currentIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption || currentHotelName;
    lightboxImg.classList.remove("is-zoomed");
    lightboxHotel.textContent = currentHotelName;
    lightboxCaption.textContent = item.caption || "";
    lightboxCounter.textContent = `${currentIndex + 1} / ${currentSet.length}`;
    const multi = currentSet.length > 1;
    lightboxPrev.style.display = multi ? "flex" : "none";
    lightboxNext.style.display = multi ? "flex" : "none";
  }
  function showPrev() { currentIndex = (currentIndex - 1 + currentSet.length) % currentSet.length; renderLightbox(); }
  function showNext() { currentIndex = (currentIndex + 1) % currentSet.length; renderLightbox(); }

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxBackdrop.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", showPrev);
  lightboxNext.addEventListener("click", showNext);
  lightboxZoom.addEventListener("click", () => lightboxImg.classList.toggle("is-zoomed"));
  lightboxImg.addEventListener("click", () => lightboxImg.classList.toggle("is-zoomed"));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });

  // Swipe support
  let touchStartX = null;
  const stage = document.getElementById("lightboxStage");
  stage.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) { dx > 0 ? showPrev() : showNext(); }
    touchStartX = null;
  }, { passive: true });

  // Wire up exp-cards / cert-cards (hotel photo sets)
  document.querySelectorAll("[data-gallery]").forEach((card) => {
    const key = card.dataset.gallery;
    const set = HOTEL_SETS[key];
    if (!set) return;
    const triggers = card.querySelectorAll("[data-open-lightbox]");
    triggers.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        openLightbox(set.images, set.hotel, 0);
      });
    });
  });

  // Wire up masonry gallery buttons
  masonry.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-gallery-index]");
    if (!btn) return;
    const idx = Number(btn.dataset.galleryIndex);
    openLightbox(galleryImages, "Gallery", idx);
  });




/* ---------------------------------------------------------
   EXP-CARD CAROUSEL — auto-slide every 3.8s, manual prev/next,
   pauses on hover, opens the existing lightbox at whichever
   slide is currently showing.
--------------------------------------------------------- */
document.querySelectorAll(".exp-card").forEach((card) => {
  const wrap = card.querySelector(".exp-card__imgwrap[data-carousel]");
  if (!wrap) return;
  const slides = Array.from(wrap.querySelectorAll(".exp-card__slide"));
  const dotsWrap = wrap.querySelector(".exp-card__dots");
  let idx = 0, timer = null;

  if (dotsWrap && slides.length > 1) {
    slides.forEach(() => {
      const dot = document.createElement("span");
      dot.className = "exp-card__dot";
      dotsWrap.appendChild(dot);
    });
  }
  const dots = dotsWrap ? Array.from(dotsWrap.children) : [];

  function show(i) {
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, si) => s.classList.toggle("is-active", si === idx));
    dots.forEach((d, di) => d.classList.toggle("is-active", di === idx));
  }
  function next() { show(idx + 1); }
  function prev() { show(idx - 1); }
  function start() { stop(); if (slides.length > 1) timer = setInterval(next, 3800); }
  function stop() { if (timer) clearInterval(timer); }

  const prevBtn = wrap.querySelector("[data-carousel-prev]");
  const nextBtn = wrap.querySelector("[data-carousel-next]");
  if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); prev(); start(); });
  if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); e.preventDefault(); next(); start(); });

  wrap.addEventListener("mouseenter", stop);
  wrap.addEventListener("mouseleave", start);

  card.querySelectorAll("[data-open-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const set = slides.map((s) => ({ src: s.getAttribute("src"), caption: s.getAttribute("alt") }));
      openLightbox(set, card.dataset.hotel || "", idx);
    });
  });

  show(0);
  start();
});



  /* ---------------------------------------------------------
     7. DETAILS MODAL (Work Experience "View Details")
  --------------------------------------------------------- */
  const detailsModal = document.getElementById("detailsModal");
  const detailsBackdrop = document.getElementById("modalBackdrop");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  function openModal(html) {
    modalBody.innerHTML = html;
    detailsModal.classList.add("is-open");
    detailsBackdrop.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    detailsModal.classList.remove("is-open");
    detailsBackdrop.classList.remove("is-open");
    document.body.style.overflow = "";
  }
  modalClose.addEventListener("click", closeModal);
  detailsBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && detailsModal.classList.contains("is-open")) closeModal();
  });

  document.querySelectorAll("[data-view-details]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest("[data-gallery]");
      const key = card && card.dataset.gallery;
      const set = HOTEL_SETS[key];
      if (!set || !set.details) return;
      const d = set.details;
      openModal(`
        <h3>${d.title}</h3>
        <p>${d.meta}</p>
        <ul>${d.points.map((p) => `<li>${p}</li>`).join("")}</ul>
      `);
    });
  });

  /* ---------------------------------------------------------
     8. CONTACT FORM (front-end only demo submission)
  --------------------------------------------------------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      formStatus.textContent = "Please fill in every field before sending.";
      return;
    }
    formStatus.textContent = "Thank you — your message has been noted. I'll get back to you shortly.";
    form.reset();
  });
})();
