/* ---------- Elements and state ---------- */
const projectsEl = document.getElementById("projects");
const filtersEl = document.getElementById("filters");
const state = { type: "all" };

/* The enlarge dialog is created here, so the page works even if index.html has none */
let lightbox = document.getElementById("lightbox");
if (!lightbox) {
  lightbox = document.createElement("dialog");
  lightbox.id = "lightbox";
  lightbox.setAttribute("aria-label", "Vergrößertes Bild");
  lightbox.innerHTML = '<img alt="">';
  document.body.appendChild(lightbox);
}
const lightboxImg = lightbox.querySelector("img");

/* ---------- Filters ---------- */
function renderFilters() {
  const present = Object.keys(TYPES).filter(k => projects.some(p => p.type === k));
  const all = [["all", "Alle Arbeiten"], ...present.map(k => [k, TYPES[k]])];
  if (!all.some(([k]) => k === state.type)) state.type = "all";

  filtersEl.innerHTML = all.map(([key, label]) =>
    `<button class="chip" type="button" data-type="${key}" aria-pressed="${state.type === key}">${label}</button>`
  ).join("");
}

/* ---------- Projects ---------- */
function columnsFor(p) {
  const n = p.images.length;
  if (p.layout === "wide") return 1;
  if (p.layout === "screens") return 2;
  if (p.layout === "phones" && n > 4) return 3;
  return Math.min(n, 4);
}

function galleryHTML(p) {
  const shots = p.images.map((img, i) => {
    const alt = img.alt || `${p.title}, Bild ${i + 1}`;
    return `<button class="shot" type="button" data-src="${img.src}" data-alt="${alt}" aria-label="Vergrößern: ${alt}">
      <img src="${img.src}" alt="${alt}" loading="lazy" decoding="async">
    </button>`;
  }).join("");
  return `<div class="gallery ${p.layout || ""}" style="--n:${columnsFor(p)}">${shots}</div>`;
}

function projectHTML(p) {
  const tools = (p.tools || []).length
    ? `<ul class="tools">${p.tools.map(t => `<li>${t}</li>`).join("")}</ul>`
    : "";
  return `<article class="project">
    ${galleryHTML(p)}
    <h3 class="project-title">${p.title}</h3>
    ${tools}
    <p class="project-text">${p.text}</p>
    <a class="project-link" href="${p.link}">Case Study ansehen</a>
  </article>`;
}

function render() {
  /* Group by type, in the order of TYPES */
  projectsEl.innerHTML = Object.keys(TYPES)
    .filter(type => state.type === "all" || state.type === type)
    .map(type => ({ type, list: projects.filter(p => p.type === type) }))
    .filter(group => group.list.length)
    .map(({ type, list }) => `<section class="group" aria-labelledby="group-${type}">
      <h2 class="group-title" id="group-${type}">${TYPES[type]}</h2>
      ${list.map(projectHTML).join("")}
    </section>`)
    .join("");

  observeProjects();
}

/* ---------- Reveal images once when they scroll into view ---------- */
const observer = "IntersectionObserver" in window
  ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("reached");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 })
  : null;

function observeProjects() {
  document.querySelectorAll(".project").forEach(el => {
    if (observer) observer.observe(el);
    else el.classList.add("reached");
  });
}

/* ---------- Events ---------- */
filtersEl.addEventListener("click", e => {
  const button = e.target.closest("[data-type]");
  if (!button) return;
  state.type = button.dataset.type;
  renderFilters();
  render();
});

/* Click an image to enlarge it; click anywhere or press Esc to close */
projectsEl.addEventListener("click", e => {
  const shot = e.target.closest(".shot");
  if (!shot) return;
  lightboxImg.src = shot.dataset.src;
  lightboxImg.alt = shot.dataset.alt;
  if (lightbox.showModal) lightbox.showModal();
});
lightbox.addEventListener("click", () => lightbox.close());

renderFilters();
render();
