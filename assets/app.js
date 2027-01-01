/* ============================================================
   Fiore Studio Creativo — interacciones
   Edita solo el objeto LINKS para actualizar redes y contacto.
   ============================================================ */

const LINKS = {
  whatsapp: "https://wa.me/51902452891?text=Hola%20Fiorella%20%E2%9C%B3%2C%20vi%20tu%20web%20y%20me%20gustar%C3%ADa%20conversar%20sobre%20mi%20proyecto.",
  curso: "https://elerarose.gumroad.com/l/esucq",
  tiktok: "https://www.tiktok.com/@fiore.studiocreativo",
  instagram: "https://www.instagram.com/fiore.studiocreativo",
  linkedin: "https://www.linkedin.com/in/fiorella-rospigliosi-4140161a6/"
};

const PROJECTS = [
  {
    title: "Dormitorio principal",
    cat: "Dormitorios · Residencial",
    desc: "Madera, luz indirecta y almacenamiento a medida para un dormitorio que se siente como un refugio.",
    img: "assets/proyecto-dormitorio.webp",
    alt: "Dormitorio principal con panel de madera, iluminación indirecta y televisor integrado"
  },
  {
    title: "Cuarto de manualidades",
    cat: "Oficinas · Residencial",
    desc: "Un rincón creativo, ordenado y lleno de luz para dar rienda suelta a las ideas.",
    img: "assets/proyecto-manualidades.webp",
    alt: "Cuarto de manualidades con escritorio de madera, panel perforado y estanterías de colores"
  },
  {
    title: "Madera & mármol",
    cat: "Cocinas · Residencial",
    desc: "Materiales nobles, una isla generosa y una paleta cálida que invita a quedarse.",
    img: "assets/proyecto-cocina-madera.webp",
    alt: "Cocina con muebles de madera, isla de mármol y campana de diseño"
  },
  {
    title: "Cocina luminosa",
    cat: "Cocinas · Residencial",
    desc: "Blanco, madera y detalles suaves: una cocina que abraza y ordena la rutina.",
    img: "assets/proyecto-cocina-blanca.webp",
    alt: "Cocina luminosa en tonos crema con isla, lámpara de neón y sillas tapizadas"
  },
  {
    title: "Oficina Sube.pe",
    cat: "Oficinas · Comercial",
    desc: "Un espacio de trabajo que comunica la identidad de la marca y cuida a quien lo usa.",
    img: "assets/proyecto-oficina.webp",
    alt: "Oficina corporativa con escritorio de madera, muebles azules y logotipo Sube.pe"
  },
  {
    title: "Planos & layout",
    cat: "Entregables · Layout",
    desc: "Plantas de distribución y láminas claras para presentar y ejecutar con confianza.",
    img: "assets/proyecto-planos.webp",
    alt: "Lámina de presentación con planta de distribución ilustrada, mobiliario codificado y medidas"
  }
];

const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Enlaces centralizados ---------- */
$$("[data-link]").forEach((el) => {
  const url = LINKS[el.dataset.link];
  if (url) el.setAttribute("href", url);
});
$("#year").textContent = new Date().getFullYear();

/* ---------- Header, progreso y WhatsApp flotante ---------- */
const header = $("#header");
const progressBar = $("#progressBar");
const waFloat = $(".wa-float");
let scrollTicking = false;

function onScroll() {
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle("is-scrolled", y > 28);
  if (progressBar) progressBar.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
  if (waFloat) waFloat.classList.toggle("is-visible", y > 620);
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

/* ---------- WhatsApp flotante: se oculta junto al footer ---------- */
const siteFooter = $(".site-footer");
if (siteFooter && waFloat && "IntersectionObserver" in window) {
  new IntersectionObserver((entries) => {
    waFloat.classList.toggle("is-near-footer", entries[0].isIntersecting);
  }, { threshold: 0.06 }).observe(siteFooter);
}

/* ---------- Menú móvil ---------- */
const burger = $("#burger");
const mobileMenu = $("#mobileMenu");
let menuOpen = false;

function setMenu(open) {
  menuOpen = open;
  burger.classList.toggle("is-open", open);
  mobileMenu.classList.toggle("is-open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  mobileMenu.setAttribute("aria-hidden", String(!open));
  document.documentElement.classList.toggle("is-locked", open);
}

burger.addEventListener("click", () => setMenu(!menuOpen));
$$("a", mobileMenu).forEach((a) => a.addEventListener("click", () => setMenu(false)));

/* ---------- Revelado al hacer scroll ---------- */
const revealEls = $$("[data-reveal]");

if ("IntersectionObserver" in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  revealEls.forEach((el) => revealObserver.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

/* ---------- Contadores ---------- */
function animateCount(el) {
  const target = Number(el.dataset.count || 0);
  if (reduceMotion) {
    el.textContent = String(target);
    return;
  }
  const duration = 1500;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = String(Math.round(target * eased));
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

const counters = $$("[data-count]");
if ("IntersectionObserver" in window) {
  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        countObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach((el) => countObserver.observe(el));
} else {
  counters.forEach(animateCount);
}

/* ---------- Navegación activa ---------- */
const navLinks = $$(".nav a");
const sections = navLinks
  .map((link) => { const h = link.getAttribute("href"); return h && h.startsWith("#") ? document.querySelector(h) : null; })
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });

  sections.forEach((section) => navObserver.observe(section));
}

/* ---------- Parallax suave del hero ---------- */
const parallaxEls = $$("[data-parallax]");
const canParallax = !reduceMotion && window.matchMedia("(min-width: 981px)").matches;

if (canParallax) {
  let raf = null;
  function parallax() {
    const y = window.scrollY;
    if (y < window.innerHeight * 1.3) {
      parallaxEls.forEach((el) => {
        const factor = el.dataset.parallax === "main" ? -0.045 : 0.05;
        el.style.transform = `translate3d(0, ${y * factor}px, 0)`;
      });
    }
    raf = null;
  }
  window.addEventListener("scroll", () => {
    if (!raf) raf = requestAnimationFrame(parallax);
  }, { passive: true });
}

/* ---------- Filtros del portafolio ---------- */
const filterButtons = $$(".filter");
const projectCards = $$(".project");
const projectsGrid = $("#projectsGrid");

function currentVisibleIndexes() {
  return projectCards
    .map((card, i) => (card.classList.contains("is-hidden") ? -1 : Number(card.dataset.project ?? i)))
    .filter((i) => i >= 0);
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    if (btn.classList.contains("is-active")) return;

    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    projectsGrid.classList.add("is-swapping");

    window.setTimeout(() => {
      projectCards.forEach((card) => {
        const show = filter === "todos" || card.dataset.cat === filter;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("is-in");
      });
      projectsGrid.classList.remove("is-swapping");
    }, 200);
  });
});

/* ---------- Lightbox ---------- */
const lightbox = $("#lightbox");
const lbImg = $("#lbImg");
const lbTitle = $("#lbTitle");
const lbCat = $("#lbCat");
const lbDesc = $("#lbDesc");
const lbIndex = $("#lbIndex");
const lbTotal = $("#lbTotal");
const lbClose = $("#lbClose");
const lbPrev = $("#lbPrev");
const lbNext = $("#lbNext");
let lbList = [];
let lbPos = 0;
let lastFocus = null;

function renderLightbox() {
  const project = PROJECTS[lbList[lbPos]];
  lbImg.src = project.img;
  lbImg.alt = project.alt;
  lbTitle.textContent = project.title;
  lbCat.textContent = project.cat;
  lbDesc.textContent = project.desc;
  lbIndex.textContent = String(lbPos + 1).padStart(2, "0");
  lbTotal.textContent = String(lbList.length).padStart(2, "0");
}

function openLightbox(index) {
  const visible = currentVisibleIndexes();
  lbList = visible.includes(index) ? visible : visible.length ? visible : PROJECTS.map((_, i) => i);
  lbPos = Math.max(0, lbList.indexOf(index));
  renderLightbox();
  lastFocus = document.activeElement;
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("is-locked");
  lbClose.focus({ preventScroll: true });
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("is-locked");
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}

function stepLightbox(dir) {
  lbPos = (lbPos + dir + lbList.length) % lbList.length;
  renderLightbox();
}

$$(".project-media[data-project]").forEach((btn) => {
  btn.addEventListener("click", () => openLightbox(Number(btn.dataset.project)));
});
if (lightbox) {
  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLightbox(-1));
  lbNext.addEventListener("click", () => stepLightbox(1));
}

document.addEventListener("keydown", (e) => {
  if (!lightbox || !lightbox.classList.contains("is-open")) {
    if (e.key === "Escape" && menuOpen) setMenu(false);
    return;
  }
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") stepLightbox(1);
  if (e.key === "ArrowLeft") stepLightbox(-1);

  if (e.key === "Tab") {
    const focusables = $$("button, a[href]", lightbox).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

/* Cierra el menú al pasar a escritorio */
window.addEventListener("resize", () => {
  if (window.innerWidth > 1100 && menuOpen) setMenu(false);
});

/* ---------- Formulario de contacto: compone el mensaje de WhatsApp ---------- */
const contactForm = $("#contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#cfName").value.trim();
    const type = $("#cfType").value;
    const msg = $("#cfMsg").value.trim();
    const error = $("#cfError");
    if (!name || !msg) {
      error.hidden = false;
      (!name ? $("#cfName") : $("#cfMsg")).focus();
      return;
    }
    error.hidden = true;
    const text = `Hola Fiorella ✳, soy ${name}. Me interesa: ${type}. ${msg}`;
    window.open(`https://wa.me/51902452891?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });
}
