const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Globo de diálogo: texto que se escribe solo ---------- */
(function typeBubble() {
  const el = document.getElementById("bubble-text");
  const full = el.dataset.lines.split("|").join("\n");
  if (reduceMotion) { el.textContent = full; el.classList.add("done"); return; }
  let i = 0;
  setTimeout(function tick() {
    el.textContent = full.slice(0, ++i);
    if (i < full.length) {
      const c = full[i - 1];
      setTimeout(tick, c === "\n" ? 450 : c === "." || c === "," ? 260 : 38);
    } else el.classList.add("done");
  }, 1300);
})();

/* ---------- Contacto ---------- */
(function contacto() {
  const adopt = document.getElementById("btn-adopt");
  if (CONTACTO.linkedin) adopt.href = CONTACTO.linkedin;
  else if (CONTACTO.mail) { adopt.href = "mailto:" + CONTACTO.mail; adopt.removeAttribute("target"); }
  const mail = document.getElementById("link-mail");
  if (CONTACTO.mail) { mail.href = "mailto:" + CONTACTO.mail; mail.textContent = CONTACTO.mail; }
  const cv = document.getElementById("link-cv");
  if (!CONTACTO.cv) cv.remove();
  else {
    cv.href = CONTACTO.cv;
    fetch(CONTACTO.cv, { method: "HEAD" }).then(r => { if (!r.ok) cv.remove(); }).catch(() => {});
  }
})();

/* ---------- Carrusel de trabajos ---------- */
const carousel = document.getElementById("carousel");
const base = t => "img/trabajos/" + t.carpeta + "/";

function placeholder(t, cls) {
  const d = document.createElement("div");
  d.className = cls;
  d.textContent = t.titulo;
  return d;
}

// Prueba una imagen con varias extensiones; devuelve la primera que existe.
function findImage(path, cb) {
  const exts = [".jpg", ".png", ".webp", ".jpeg"];
  let k = 0;
  (function tryNext() {
    if (k >= exts.length) return cb(null);
    const src = path + exts[k++];
    const img = new Image();
    img.onload = () => cb(src);
    img.onerror = tryNext;
    img.src = src;
  })();
}

TRABAJOS.forEach((t, i) => {
  const card = document.createElement("button");
  card.className = "work";
  card.setAttribute("aria-label", "Ver " + t.titulo);
  const ph = placeholder(t, "work__ph");
  card.appendChild(ph);
  findImage(base(t) + "portada", src => {
    if (!src) return;
    const img = document.createElement("img");
    img.className = "work__img"; img.src = src; img.alt = t.titulo; img.loading = "lazy"; img.draggable = false;
    ph.replaceWith(img);
  });
  const info = document.createElement("span");
  info.className = "work__info";
  info.innerHTML = `<span class="work__title"></span><span class="work__client"></span>`;
  info.querySelector(".work__title").textContent = t.titulo;
  info.querySelector(".work__client").textContent = t.cliente;
  card.appendChild(info);
  if (t.premio) {
    const p = document.createElement("span");
    p.className = "award"; p.textContent = "🏆 " + t.premio;
    info.appendChild(p);
  }
  if (t.enElHorno) {
    const s = document.createElement("span");
    s.className = "seal"; s.textContent = "En el horno";
    card.appendChild(s);
  }
  card.addEventListener("click", () => { if (!dragMoved) openCase(i); });
  carousel.appendChild(card);
});

const step = () => (carousel.querySelector(".work")?.offsetWidth || 400) + 24;
document.getElementById("prev").onclick = () => carousel.scrollBy({ left: -step(), behavior: "smooth" });
document.getElementById("next").onclick = () => carousel.scrollBy({ left: step(), behavior: "smooth" });
carousel.addEventListener("keydown", e => {
  if (e.key === "ArrowRight") carousel.scrollBy({ left: step(), behavior: "smooth" });
  if (e.key === "ArrowLeft") carousel.scrollBy({ left: -step(), behavior: "smooth" });
});

// Arrastrar con el mouse (en celular ya se desliza con el dedo)
let dragMoved = false, startX = 0, startScroll = 0, dragging = false;
carousel.addEventListener("pointerdown", e => {
  if (e.pointerType !== "mouse") return;
  dragging = true; dragMoved = false; startX = e.clientX; startScroll = carousel.scrollLeft;
});
window.addEventListener("pointermove", e => {
  if (!dragging) return;
  const dx = e.clientX - startX;
  if (Math.abs(dx) > 6) { dragMoved = true; carousel.classList.add("dragging"); }
  if (dragMoved) carousel.scrollLeft = startScroll - dx;
});
window.addEventListener("pointerup", () => {
  if (!dragging) return;
  dragging = false;
  if (dragMoved) {
    carousel.classList.remove("dragging");
    const w = step();
    carousel.scrollTo({ left: Math.round(carousel.scrollLeft / w) * w, behavior: "smooth" });
    setTimeout(() => (dragMoved = false), 50);
  }
});

/* ---------- Panel de cada case ---------- */
const caseEl = document.getElementById("case");
const caseContent = document.getElementById("case-content");
let lastFocus = null;

function embedUrl(url) {
  let m = url.match(/(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{6,})/);
  if (m) return "https://www.youtube-nocookie.com/embed/" + m[1];
  m = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (m) return "https://player.vimeo.com/video/" + m[1];
  return null;
}

function openCase(i) {
  const t = TRABAJOS[i];
  const next = (i + 1) % TRABAJOS.length;
  caseContent.innerHTML = `
    <p class="case__client"></p>
    <h2 class="case__title" id="case-title"></h2>
    ${t.equipo ? '<p class="case__team"></p>' : ""}
    ${t.enElHorno ? '<span class="seal">En el horno</span>' : ""}
    ${t.premio ? '<span class="award award--big"></span>' : ""}
    <p class="case__idea"></p>
    <div class="case__media"></div>
    <p class="case__text"></p>
    <div class="case__next"><button class="btn">Siguiente trabajo →</button></div>`;
  caseContent.querySelector(".case__client").textContent = t.cliente;
  caseContent.querySelector(".case__title").textContent = t.titulo;
  if (t.equipo) caseContent.querySelector(".case__team").textContent = "Con " + t.equipo;
  caseContent.querySelector(".case__idea").textContent = t.idea;
  if (t.premio) caseContent.querySelector(".award").textContent = "🏆 " + t.premio;
  caseContent.querySelector(".case__text").textContent = t.texto;
  caseContent.querySelector(".case__next button").onclick = () => { openCase(next); caseEl.scrollTo(0, 0); };

  const media = caseContent.querySelector(".case__media");
  const v = t.video && embedUrl(t.video);
  if (v) {
    media.insertAdjacentHTML("beforeend",
      `<div class="case__video"><iframe src="${v}" title="Video de ${t.titulo.replace(/"/g, "")}" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe></div>`);
  }
  // Busca 1, 2, 3... hasta que no haya más imágenes
  let n = 1, found = 0;
  (function loadNext() {
    findImage(base(t) + n, src => {
      if (src) {
        const img = document.createElement("img");
        img.src = src; img.alt = t.titulo + " — imagen " + n; img.loading = "lazy";
        media.appendChild(img);
        found++; n++; loadNext();
      } else if (!found && !v) {
        media.innerHTML = '<div class="case__empty">Charo todavía está buscando las fotos de este trabajo. 🐾</div>';
      }
    });
  })();

  if (caseEl.hidden) {
    lastFocus = document.activeElement;
    caseEl.hidden = false;
    document.body.style.overflow = "hidden";
  }
  document.getElementById("case-close").focus();
}

function closeCase() {
  caseEl.hidden = true;
  caseContent.innerHTML = "";
  document.body.style.overflow = "";
  if (lastFocus) lastFocus.focus();
}
document.getElementById("case-close").onclick = closeCase;
document.addEventListener("keydown", e => { if (e.key === "Escape" && !caseEl.hidden) closeCase(); });

/* ---------- Tarjetas que se dan vuelta ---------- */
// La primera tarjeta "espía" una vez cuando aparece la sección, para mostrar que se dan vuelta
(function peek() {
  const first = document.querySelector(".flip");
  if (!first || reduceMotion || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      io.disconnect();
      setTimeout(() => {
        if (first.getAttribute("aria-pressed") === "true") return;
        first.classList.add("peek");
        setTimeout(() => first.classList.remove("peek"), 1700);
      }, 500);
    }
  }, { threshold: 0.6 });
  io.observe(first);
})();
document.querySelectorAll(".flip").forEach(card => {
  card.addEventListener("click", () =>
    card.setAttribute("aria-pressed", card.getAttribute("aria-pressed") === "true" ? "false" : "true"));
});

/* ---------- Cursor pata + huellitas ---------- */
(function pawCursor() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  const paw = document.getElementById("paw-cursor");
  const img = paw.querySelector("img");
  const HOT_X = 14, HOT_Y = 1; // la punta de la pata (en px, con la pata a 80 px de alto)
  let x = -100, y = -100, raf = null;

  const start = () => document.documentElement.classList.add("has-paw");
  img.complete ? start() : (img.onload = start);

  const render = () => { paw.style.transform = `translate(${x - HOT_X}px, ${y - HOT_Y}px)`; raf = null; };
  window.addEventListener("mousemove", e => {
    x = e.clientX; y = e.clientY;
    if (!raf) raf = requestAnimationFrame(render);
    const clickable = e.target.closest("a, button, .carousel, [tabindex]");
    paw.classList.toggle("hover", !!clickable);
  });
  document.addEventListener("mouseleave", () => { x = y = -100; render(); });

  window.addEventListener("mousedown", e => {
    paw.classList.add("tap");
    if (reduceMotion) return;
    const p = document.createElement("i");
    p.className = "paw-icon paw-print";
    p.style.left = e.clientX + "px"; p.style.top = e.clientY + "px";
    p.style.setProperty("--r", (Math.random() * 50 - 25).toFixed(0) + "deg");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1000);
  });
  window.addEventListener("mouseup", () => paw.classList.remove("tap"));
})();

/* ---------- Chapita: al tocarla se frena y queda el QR ---------- */
(function chapita() {
  const btn = document.getElementById("tag-btn");
  const video = document.getElementById("tag-video");
  const hint = document.getElementById("tag-hint");
  if (!btn) return;
  if (reduceMotion) video.removeAttribute("autoplay");
  btn.addEventListener("click", () => {
    const showQR = btn.getAttribute("aria-pressed") !== "true";
    btn.setAttribute("aria-pressed", showQR ? "true" : "false");
    btn.setAttribute("aria-label", showQR ? "Volver a girar la chapita" : "Ver el QR de la chapita");
    hint.textContent = showQR ? "Escaneá y llevame con vos" : "Tocá la chapita";
    if (showQR) video.pause(); else if (!reduceMotion) video.play().catch(() => {});
  });
})();
