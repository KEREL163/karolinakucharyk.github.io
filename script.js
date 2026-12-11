// 1. BAZA PROJEKTÓW — tutaj dopisujesz kolejne gry i prace
const PROJECTS = [
  {
    id: "gra-1",
    categories: ["animacja", "grafika-2d", "concept-art"],
    // Gdy wrzucisz własne pliki do folderu assets/, podmień poniższe ścieżki
    poster: "",
    video: "assets/gra1-filmik.mp4",
    gallery: [
      { src: "assets/gra1-screen1.jpg", label: "TU GALERIA DO KLIKNIĘCIA" },
      { src: "assets/gra1-screen2.jpg", label: "TU GALERIA DO KLIKNIĘCIA" },
      { src: "assets/gra1-screen3.jpg", label: "TU GALERIA DO KLIKNIĘCIA" },
      { src: "assets/gra1-screen4.jpg", label: "TU GALERIA DO KLIKNIĘCIA" }
    ],
    pl: {
      title: "Przykładowa Gra 1",
      description: "Krótki opis gry, klimatu, rozgrywki oraz tego, co powstało w ramach projektu.",
      role: "Animacja 2D, Concept Art, Grafika do gry",
      tools: "Procreate, ToonSquid, Unity"
    },
    en: {
      title: "Sample Game 1",
      description: "Short description of the game, atmosphere, gameplay, and key deliverables created for the project.",
      role: "2D Animation, Concept Art, Game Art",
      tools: "Procreate, ToonSquid, Unity"
    }
  },
  {
    id: "gra-2",
    categories: ["grafika-2d", "concept-art"],
    poster: "",
    video: "",
    gallery: [
      { src: "assets/gra2-screen1.jpg", label: "GALERIA 1" },
      { src: "assets/gra2-screen2.jpg", label: "GALERIA 2" },
      { src: "assets/gra2-screen3.jpg", label: "GALERIA 3" },
      { src: "assets/gra2-screen4.jpg", label: "GALERIA 4" }
    ],
    pl: {
      title: "Przykładowa Gra 2",
      description: "Opis drugiego projektu — możesz go łatwo podmienić na swój własny.",
      role: "Concept Art, Ilustracje 2D",
      tools: "Photoshop, Figma"
    },
    en: {
      title: "Sample Game 2",
      description: "Description of the second project — easily replaceable with your own project details.",
      role: "Concept Art, 2D Illustrations",
      tools: "Photoshop, Figma"
    }
  }
];

// 2. TŁUMACZENIA (PL / ENG)
const TRANSLATIONS = {
  pl: {
    brand: "KAROLINA KUCHARYK",
    nav_about: "O MNIE",
    nav_skills: "UMIEJĘTNOŚCI",
    nav_projects: "GRY",
    nav_contact: "KONTAKT",
    avatar_placeholder: "TUTAJ GRAFIKA MOJEGO AWATARA",
    about_desc:
      "TUTAJ OPIS MNIE — napisz kilka zdań o tym, co tworzysz (animacje, gry, grafika 2D, concept art), co Cię inspiruje i jakiego rodzaju projektów lub współpracy szukasz.",
    btn_projects: "PROJEKTY",
    btn_cv: "CV",
    skills_title: "UMIEJĘTNOŚCI",
    skill_1: "Animacja poklatkowa",
    skill_2: "Animacja rigowana 2D",
    skill_3: "Grafika 2D",
    skill_4: "Concept art",
    programs_title: "PROGRAMY",
    prog_cat_1: "Programowanie:",
    prog_cat_2: "Grafika i animacja:",
    prog_cat_3: "Montaż Wideo:",
    projects_title: "MOJE PROJEKTY",
    filter_anim: "ANIMACJA",
    filter_2d: "GRAFIKA 2D",
    filter_concept: "CONCEPT ART",
    filter_all: "WSZYSTKO",
    card_title_prefix: "TYTUŁ GRY:",
    card_hover_hint: "TU FILMIK JAKIŚ LECI JAK NAJEDZIESZ",
    contact_title: "KONTAKT:",
    btn_email: "EMAIL",
    social_title: "SOCIAL MEDIA:",
    viewer_hint: "TU SIĘ GRAFIKI WYŚWIETLAJĄ:",
    label_title: "TYTUŁ GRY:",
    label_desc: "OPIS GRY:",
    label_role: "MOJA ROLA:",
    label_tools: "UŻYTE PROGRAMY:"
  },
  en: {
    brand: "KAROLINA KUCHARYK",
    nav_about: "ABOUT ME",
    nav_skills: "SKILLS",
    nav_projects: "GAMES",
    nav_contact: "CONTACT",
    avatar_placeholder: "YOUR AVATAR ARTWORK HERE",
    about_desc:
      "ABOUT ME TEXT — write a few sentences about what you create (animation, games, 2D art, concept art), what inspires you, and what projects or roles you are looking for.",
    btn_projects: "PROJECTS",
    btn_cv: "CV",
    skills_title: "SKILLS",
    skill_1: "Frame-by-frame animation",
    skill_2: "2D rigged animation",
    skill_3: "2D art",
    skill_4: "Concept art",
    programs_title: "SOFTWARE",
    prog_cat_1: "Programming:",
    prog_cat_2: "Art & Animation:",
    prog_cat_3: "Video Editing:",
    projects_title: "MY PROJECTS",
    filter_anim: "ANIMATION",
    filter_2d: "2D ART",
    filter_concept: "CONCEPT ART",
    filter_all: "ALL",
    card_title_prefix: "GAME TITLE:",
    card_hover_hint: "VIDEO PLAYS HERE WHEN YOU HOVER",
    contact_title: "CONTACT:",
    btn_email: "EMAIL",
    social_title: "SOCIAL MEDIA:",
    viewer_hint: "ARTWORK DISPLAYED HERE:",
    label_title: "GAME TITLE:",
    label_desc: "GAME DESCRIPTION:",
    label_role: "MY ROLE:",
    label_tools: "SOFTWARE USED:"
  }
};

let currentLang = "pl";
let currentFilter = "all";
let activeProject = null;
let activeSlideIndex = 0;

// Elementy DOM
const projectsGrid = document.getElementById("projectsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");
const langToggleBtn = document.getElementById("langToggle");

const modal = document.getElementById("projectModal");
const modalCloseBtn = document.getElementById("modalClose");
const modalMainStage = document.querySelector(".main-viewer-stage");
const modalMainImage = document.getElementById("modalMainImage");
const modalViewerHint = document.getElementById("modalViewerHint");
const modalThumbsGrid = document.getElementById("modalThumbsGrid");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

const modalTitleValue = document.getElementById("modalTitleValue");
const modalDescValue = document.getElementById("modalDescValue");
const modalRoleValue = document.getElementById("modalRoleValue");
const modalToolsValue = document.getElementById("modalToolsValue");

// Obsługa braku pliku awatara przed wgraniem własnego
function setupAvatarFallback() {
  const avatarBox = document.querySelector(".avatar-box");
  const avatarImg = document.getElementById("avatarImg");
  if (!avatarBox || !avatarImg) return;

  avatarBox.classList.add("is-missing");
  avatarImg.addEventListener("load", () => avatarBox.classList.remove("is-missing"));
  avatarImg.addEventListener("error", () => avatarBox.classList.add("is-missing"));
}

// Zastosowanie tłumaczeń PL / ENG
function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;

  const dict = TRANSLATIONS[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  renderProjects();
  if (activeProject) {
    fillModalDetails(activeProject);
  }
}

// Renderowanie kafelków projektów
function renderProjects() {
  const dict = TRANSLATIONS[currentLang];
  const filtered =
    currentFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.categories.includes(currentFilter));

  projectsGrid.innerHTML = "";

  filtered.forEach((project) => {
    const localized = project[currentLang] || project.pl;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "project-card";
    card.setAttribute("aria-label", `${dict.card_title_prefix} ${localized.title}`);

    const header = document.createElement("div");
    header.className = "project-card-header";
    header.textContent = `${dict.card_title_prefix} ${localized.title}`;

    const mediaBox = document.createElement("div");
    mediaBox.className = "project-media-box";

    const posterImg = document.createElement("img");
    posterImg.className = "project-poster";
    posterImg.alt = localized.title;
    if (project.poster) {
      posterImg.src = project.poster;
    } else {
      posterImg.style.display = "none";
    }

    const hint = document.createElement("span");
    hint.className = "project-hover-hint";
    hint.textContent = dict.card_hover_hint;

    const videoEl = document.createElement("video");
    videoEl.className = "project-video";
    videoEl.muted = true;
    videoEl.loop = true;
    videoEl.playsInline = true;
    videoEl.preload = "metadata";

    if (project.video) {
      videoEl.src = project.video;
      videoEl.classList.add("has-video");
      hint.classList.add("hide-on-hover");
    }

    card.addEventListener("mouseenter", () => {
      if (project.video) {
        videoEl.play().catch(() => {});
      }
    });

    card.addEventListener("mouseleave", () => {
      if (project.video) {
        videoEl.pause();
        videoEl.currentTime = 0;
      }
    });

    card.addEventListener("click", () => openProjectModal(project));

    mediaBox.appendChild(posterImg);
    mediaBox.appendChild(videoEl);
    mediaBox.appendChild(hint);

    card.appendChild(header);
    card.appendChild(mediaBox);
    projectsGrid.appendChild(card);
  });
}

// Otwieranie modalu projektu
function openProjectModal(project) {
  activeProject = project;
  activeSlideIndex = 0;
  fillModalDetails(project);
  renderModalGallery();

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  activeProject = null;
}

function fillModalDetails(project) {
  const dict = TRANSLATIONS[currentLang];
  const localized = project[currentLang] || project.pl;

  modalViewerHint.textContent = dict.viewer_hint;
  modalTitleValue.textContent = localized.title;
  modalDescValue.textContent = localized.description;
  modalRoleValue.textContent = localized.role;
  modalToolsValue.textContent = localized.tools;
}

function renderModalGallery() {
  if (!activeProject) return;
  const items = activeProject.gallery.slice(0, 4);
  while (items.length < 4) {
    items.push({ src: "", label: TRANSLATIONS[currentLang].viewer_hint });
  }

  const currentItem = items[activeSlideIndex] || items[0];
  modalMainStage.classList.add("is-missing");
  modalMainImage.alt = currentItem.label || "";

  if (currentItem.src) {
    modalMainImage.onload = () => modalMainStage.classList.remove("is-missing");
    modalMainImage.onerror = () => modalMainStage.classList.add("is-missing");
    modalMainImage.src = currentItem.src;
  } else {
    modalMainImage.removeAttribute("src");
  }

  modalThumbsGrid.innerHTML = "";
  items.forEach((item, idx) => {
    const thumbBtn = document.createElement("button");
    thumbBtn.type = "button";
    thumbBtn.className = "thumb-tile is-missing" + (idx === activeSlideIndex ? " active" : "");
    thumbBtn.setAttribute("aria-label", item.label || `Grafika ${idx + 1}`);

    const thumbImg = document.createElement("img");
    thumbImg.alt = item.label || `Grafika ${idx + 1}`;

    const thumbLabel = document.createElement("span");
    thumbLabel.className = "thumb-label";
    thumbLabel.textContent = item.label || "TU GALERIA DO KLIKNIĘCIA";

    if (item.src) {
      thumbImg.onload = () => thumbBtn.classList.remove("is-missing");
      thumbImg.onerror = () => thumbBtn.classList.add("is-missing");
      thumbImg.src = item.src;
    }

    thumbBtn.addEventListener("click", () => {
      activeSlideIndex = idx;
      renderModalGallery();
    });

    thumbBtn.appendChild(thumbImg);
    thumbBtn.appendChild(thumbLabel);
    modalThumbsGrid.appendChild(thumbBtn);
  });
}

function stepSlide(delta) {
  if (!activeProject) return;
  const count = Math.min(activeProject.gallery.length || 4, 4);
  activeSlideIndex = (activeSlideIndex + delta + count) % count;
  renderModalGallery();
}

// Zdarzenia filtrów, języka i okna modalnego
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.getAttribute("data-filter");
    renderProjects();
  });
});

langToggleBtn.addEventListener("click", () => {
  applyLanguage(currentLang === "pl" ? "en" : "pl");
});

modalCloseBtn.addEventListener("click", closeProjectModal);
prevSlideBtn.addEventListener("click", () => stepSlide(-1));
nextSlideBtn.addEventListener("click", () => stepSlide(1));

modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    closeProjectModal();
  }
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeProjectModal();
  if (e.key === "ArrowLeft") stepSlide(-1);
  if (e.key === "ArrowRight") stepSlide(1);
});

// Start
setupAvatarFallback();
applyLanguage("pl");