const sections = {
  home: document.getElementById("home"),
  gallery: document.getElementById("gallery"),
  detail: document.getElementById("detail"),
  player: document.getElementById("player"),
  about: document.getElementById("about"),
  contact: document.getElementById("contact")
};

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
}

function extractYouTubeId(url) {
  const match =
    url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{11})/) ||
    [];
  return match[1] || null;
}

function buildGallery() {
  const grid = document.querySelector(".gallery-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const featured = getFeatured();
  const projects = getAllVideos().filter((p) => p.id !== featured.title.toLowerCase().replace(/\s+/g, "-"));

  const all = [
    { ...featured, id: "showreel", category: "Showreel", featured: true },
    ...projects
  ];

  all.forEach((video) => {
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
        <p class="card-duration text-mono text-secondary">${video.duration || video.runtime}</p>
      </div>
    `;

    card.addEventListener("click", () => openDetail(video));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openDetail(video);
      }
    });

    grid.appendChild(card);
  });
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
  metaEl.textContent = `${video.category} · ${video.year} · ${video.runtime} · ${video.resolution}`;
  posterEl.src = video.thumbnail || "assets/stills/still-01.svg";
  posterEl.alt = `Poster de ${video.title}`;
  playerEl.innerHTML = "";
  descEl.textContent = video.description || "";
  watchBtn.dataset.videoId = video.id;
  watchBtn.textContent = "Regarder la vidéo";

  showSection("detail");
}

function openPlayer(video) {
  const player = sections.player;
  const titleEl = document.getElementById("player-title");
  const container = document.querySelector(".player-container");

  if (!titleEl || !container) return;

  titleEl.textContent = video.title;
  container.innerHTML = "";

  const youtubeId = extractYouTubeId(video.videoUrl);
  if (youtubeId) {
    const iframe = document.createElement("iframe");
    iframe.width = "100%";
    iframe.height = "560";
    iframe.src = `https://www.youtube.com/embed/${youtubeId}?enablejsapi=1&modestbranding=1&rel=0`;
    iframe.title = `Lecteur — ${video.title}`;
    iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen");
    iframe.setAttribute("allowfullscreen", "");
    iframe.loading = "lazy";
    container.appendChild(iframe);
  } else {
    container.innerHTML = `
      <div class="state-error">
        <p>Source vidéo non prise en charge.</p>
      </div>
    `;
  }

  showSection("player");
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

  document.querySelectorAll(".play-showreel").forEach((btn) => {
    btn.addEventListener("click", () => {
      const featured = getFeatured();
      openPlayer(featured);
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
    backPlayerBtn.addEventListener("click", () => showSection("gallery"));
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
