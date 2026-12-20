const sections = {
  home: document.getElementById("home"),
  gallery: document.getElementById("gallery"),
  detail: document.getElementById("detail"),
  player: document.getElementById("player"),
  about: document.getElementById("about"),
  contact: document.getElementById("contact")
};

let currentPlayerIframe = null;

function showSection(id) {
  Object.values(sections).forEach((s) => s.classList.add("hidden"));
  const target = sections[id];
  if (target) {
    target.classList.remove("hidden");
    target.scrollIntoView({ behavior: "instant", block: "start" });
  }

  document.querySelectorAll("nav a[data-section]").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("data-section") === id);
  });

  // Initialise la scène 3D lorsque la page d'accueil est affichée
  if (id === "home" && typeof window.Scene3D === "object") {
    window.Scene3D.init();
  }
}

function extractYouTubeId(url) {
  const match =
    url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/) ||
    [];
  return match[1] || null;
}

function getVideoDuration(video) {
  return video.duration || video.runtime || "";
}

function buildGallery() {
  const featuredEl = document.querySelector(".gallery-featured");
  const projectsEl = document.querySelector(".gallery-projects");
  if (!featuredEl || !projectsEl) return;

  const featured = getFeatured();
  const projects = getAllVideos().filter((p) => p.id !== featured.title.toLowerCase().replace(/\s+/g, "-"));

  featuredEl.innerHTML = "";
  projectsEl.innerHTML = "";

  const featuredCard = document.createElement("article");
  featuredCard.className = "gallery-card";
  featuredCard.setAttribute("role", "listitem");
  featuredCard.tabIndex = 0;
  featuredCard.dataset.videoId = featured.id;

  const featuredPoster = featured.thumbnail || "assets/stills/still-reel.jpg";

  featuredCard.innerHTML = `
    <img src="${featuredPoster}" alt="${featured.title}" class="card-poster" loading="eager">
    <div class="card-info">
      <span class="text-mono text-secondary" style="font-size:0.75rem;">Featured · ${featured.year}</span>
      <h3 class="card-title">${featured.title}</h3>
      <p class="card-duration text-mono text-secondary">${getVideoDuration(featured)}</p>
    </div>
  `;

  featuredCard.addEventListener("click", () => openDetail(featured));
  featuredCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openDetail(featured);
    }
  });

  featuredEl.appendChild(featuredCard);

// Gestion d'erreur d'image sur la carte featured -> fallback SVG
const featuredImg = featuredCard.querySelector(".card-poster");
featuredImg.addEventListener("error", () => {
  featuredImg.src = "assets/stills/still-reel.svg";
  featuredImg.alt = `${featured.title} (fallback)`;
});

  const ribbon = document.createElement("div");
  ribbon.className = "gallery-ribbon";
  ribbon.setAttribute("role", "list");

  projects.forEach((video) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.setAttribute("role", "listitem");
    card.tabIndex = 0;
    card.dataset.videoId = video.id;

    const poster = video.thumbnail || "assets/stills/still-01.svg";

    card.innerHTML = `
      <img src="${poster}" alt="${video.title}" class="card-poster" loading="lazy">
      <div class="card-info">
        <h3 class="card-title">${video.title}</h3>
        <p class="card-meta text-mono text-secondary">${video.category} · ${video.year}</p>
        <p class="card-duration text-mono text-secondary">${getVideoDuration(video)}</p>
      </div>
    `;

    card.addEventListener("click", () => openDetail(video));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetail(video);
      }
    });

    ribbon.appendChild(card);

// Gestion d'erreur d'image sur la carte projet -> fallback SVG
const img = card.querySelector(".card-poster");
img.addEventListener("error", () => {
  img.src = "assets/stills/still-01.svg";
  img.alt = `${video.title} (fallback)`;
});
  });

  projectsEl.appendChild(ribbon);
}

function openDetail(video) {
  const titleEl = document.getElementById("detail-title");
  const metaEl = document.querySelector(".detail-meta");
  const posterEl = document.querySelector(".detail-poster");
  const playerEl = document.querySelector(".detail-player");
  const descEl = document.querySelector(".detail-description");
  const watchBtn = document.querySelector(".watch-video");

  if (!titleEl || !metaEl || !posterEl || !playerEl || !descEl || !watchBtn) return;

  titleEl.textContent = video.title;
  metaEl.textContent = `${video.category} · ${video.year} · ${getVideoDuration(video)} · ${video.resolution}`;
  posterEl.src = video.thumbnail || "assets/stills/still-01.svg";
  posterEl.alt = `Poster de ${video.title}`;
  playerEl.innerHTML = "";
  descEl.textContent = video.description || "";
  watchBtn.dataset.videoId = video.id;
  watchBtn.textContent = "Regarder la vidéo";

  showSection("detail");
}

function ratioClass(resolution) {
  if (!resolution) return "";
  const match = resolution.match(/(\d+)\s*[×x]\s*(\d+)/);
  if (!match) return "";
  const w = Number(match[1]);
  const h = Number(match[2]);
  if (w === h) return "ratio-1-1";
  if (w > h) return "ratio-16-9";
  return "ratio-9-16";
}

function openPlayer(video) {
  const player = sections.player;
  const titleEl = document.getElementById("player-title");
  const container = document.querySelector(".player-container");

  if (!titleEl || !container) return;

  // Arrêt réel de tout lecteur précédent (nettoyage des iframes, prévention des multiples players)
  stopPlayer();

  titleEl.textContent = video.title;
  container.innerHTML = "";
  container.className = "player-container";
  const rc = ratioClass(video.resolution);
  if (rc) container.classList.add(rc);

  const youtubeId = extractYouTubeId(video.videoUrl);
  if (youtubeId) {
    const iframe = document.createElement("iframe");
    iframe.width = "100%";
    iframe.height = "100%";
    iframe.src = `https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&modestbranding=1&rel=0`;
    iframe.title = `Lecteur — ${video.title}`;
    iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen");
    iframe.setAttribute("allowfullscreen", "");
    iframe.loading = "lazy";
    container.appendChild(iframe);
    currentPlayerIframe = iframe;
  } else {
    container.innerHTML = `
      <div class="state-error">
        <p>Source vidéo non prise en charge.</p>
      </div>
    `;
    currentPlayerIframe = null;
  }

  showSection("player");
}

function stopPlayer() {
  if (currentPlayerIframe) {
    currentPlayerIframe.remove();
    currentPlayerIframe = null;
  }
}

function renderAbout() {
  const cfg = getConfig();
  const about = sections.about;
  if (!about || !cfg) return;

  about.innerHTML = `
    <h2>About</h2>
    <p class="text-mono text-secondary">${cfg.role}</p>
    <p>${cfg.name} — ${cfg.location} · ${cfg.timezone}</p>
    <p>Disponibilité : ${cfg.availability}</p>
    ${cfg.cv ? `<p><a href="${cfg.cv}" download>Télécharger le CV</a></p>` : ""}
  `;
}

function renderContact() {
  const cfg = getConfig();
  const contact = sections.contact;
  if (!contact || !cfg) return;

  const socials = cfg.socials
    .map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener">${s.label}</a></li>`)
    .join("");

  contact.innerHTML = `
    <h2>Contact</h2>
    <p>${cfg.email}</p>
    <ul class="socials">${socials}</ul>
  `;
}

function bindNavigation() {
  document.querySelectorAll("nav a[data-section]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const section = link.getAttribute("data-section");
      showSection(section);
    });
  });

  const watchBtn = document.querySelector(".watch-video");
  if (watchBtn) {
    watchBtn.addEventListener("click", () => {
      const videoId = watchBtn.dataset.videoId;
      const video = getVideoById(videoId) || getFeatured();
      openPlayer(video);
    });
  }

  const backBtn = document.querySelector(".back-to-gallery");
  if (backBtn) {
    backBtn.addEventListener("click", () => showSection("gallery"));
  }

  const backPlayerBtn = document.querySelector(".back-from-player");
  if (backPlayerBtn) {
    backPlayerBtn.addEventListener("click", () => {
      stopPlayer();
      showSection("gallery");
    });
  }
}

function init() {
  const cfg = getConfig();
  if (cfg) {
    document.title = `Portfolio audiovisuel — ${cfg.name}`;
    const brand = document.querySelector(".brand");
    if (brand) brand.textContent = cfg.name;
  }

  buildGallery();
  renderAbout();
  renderContact();
  bindNavigation();
  showSection("home");
}

document.addEventListener("DOMContentLoaded", init);
