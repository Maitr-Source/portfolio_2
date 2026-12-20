/* ============================================================================
   SCÈNE 3D — Logique POC-3D
   Positionnement des panneaux vidéo en perspective, caméra interactive,
   transitions et fallback 2D.
   ============================================================================ */

(function () {
  "use strict";

  const stage = document.querySelector(".scene-3d__stage");
  const fallback = document.querySelector(".scene-3d__fallback");
  const container = document.querySelector(".scene-3d");

  if (!stage || !container || !fallback) {
    // Éléments 3D absents : rien à faire
    return;
  }

  // Détection du support CSS 3D
  function supportsCSS3D() {
    const el = document.createElement("div");
    const props = ["perspective", "webkitPerspective", "MozPerspective"];
    return props.some((p) => p in el.style);
  }

  const is3DSupported = supportsCSS3D();
  const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.matchMedia("(max-width: 768px)").matches;

  let cameraRotX = 12;
  let cameraRotY = 0;
  let targetRotX = 12;
  let targetRotY = 0;
  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let startRotX = 12;
  let startRotY = 0;
  let animationFrame = null;
  let resizeListenerAttached = false;

  // Repositionne tous les panneaux après un redimensionnement
  function onResize() {
    const videos = getVideos();
    if (!videos || videos.length === 0) return;
    const panels = stage.querySelectorAll(".scene-3d__panel");
    panels.forEach((panel, index) => {
      positionPanel(panel, index, videos.length);
    });
    updateCamera();
  }

  // Nettoie tous les ressources (event listeners, animationFrame)
  function destroy() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    container.removeEventListener("pointerdown", onPointerDown);
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    container.removeEventListener("wheel", onWheel);
    window.removeEventListener("resize", onResize);
    isDragging = false;
    container.style.cursor = "";
    resizeListenerAttached = false;
  }

  // Récupère les vidéos depuis data.js
  function getVideos() {
    if (typeof getAllVideos === "function") {
      return getAllVideos();
    }
    return [];
  }

  // Positionne un panel en 3D sur un ruban incurvé
  function positionPanel(panel, index, total) {
    const angle = (index / Math.max(total - 1, 1)) * 60 - 30; // -30° à +30°
    const radius = 650;
    const x = Math.sin((angle * Math.PI) / 180) * radius;
    const z = Math.cos((angle * Math.PI) / 180) * radius - radius;
    const y = 0;

    panel.style.transform = `rotateY(${angle}deg) translateZ(${z}px) translateX(${x}px) translateY(${y}px)`;
    panel.style.opacity = 1;
    panel.dataset.index = index;
    panel.dataset.angle = angle;
  }

  // Construit la scène 3D
  function buildScene() {
    const videos = getVideos();
    if (!videos || videos.length === 0) {
      showFallback("Aucune vidéo disponible.");
      return;
    }

    // Nettoie le stage
    stage.innerHTML = "";

    videos.forEach((video, index) => {
      const panel = document.createElement("article");
      panel.className = "scene-3d__panel";
      panel.tabIndex = 0;
      panel.setAttribute("role", "listitem");
      panel.setAttribute("aria-label", `${video.title}, ${video.category}, ${video.year}`);

      const posterSrc = video.thumbnail || "assets/stills/still-01.svg";

      panel.innerHTML = `
        <img src="${posterSrc}" alt="${video.title}" class="scene-3d__poster" loading="lazy">
        <div class="scene-3d__label">${video.title}</div>
        <div class="scene-3d__meta">${video.category} · ${video.year}</div>
      `;

      // Gestion d'erreur de l'image -> fallback SVG
      const img = panel.querySelector(".scene-3d__poster");
      img.addEventListener("error", () => {
        img.src = "assets/stills/still-01.svg";
        img.alt = `${video.title} (fallback)`;
      });

      // Clic sur le panel -> ouvre le détail
      panel.addEventListener("click", () => {
        selectPanel(panel, video);
      });

      panel.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectPanel(panel, video);
        }
      });

      stage.appendChild(panel);
      positionPanel(panel, index, videos.length);
    });

    updateCamera();
    hideFallback();
  }

  // Met à jour la caméra (rotation du stage)
  function updateCamera() {
    if (!stage) return;
    stage.style.transform = `rotateX(${cameraRotX}deg) rotateY(${cameraRotY}deg)`;
  }

  // Sélectionne un panel (met en avant, ouvre le détail)
  function selectPanel(panel, video) {
    // Retire l'état actif des autres panels
    document.querySelectorAll(".scene-3d__panel").forEach((p) => {
      p.classList.remove("scene-3d__panel--active");
    });
    panel.classList.add("scene-3d__panel--active");

    // Oriente la caméra vers le panel sélectionné
    const angle = parseFloat(panel.dataset.angle || 0);
    targetRotY = -angle + 10; // léger décalage pour voir le panel de face
    targetRotX = 8;

    animateCamera();

    // Ouvre le détail vidéo (réutilise la fonction globale si disponible)
    if (typeof openDetail === "function") {
      openDetail(video);
    }
  }

  // Animation de la caméra (lerp simple via requestAnimationFrame)
  function animateCamera() {
    if (animationFrame) {
      cancelAnimationFrame(animationFrame);
    }

    function step() {
      const dx = targetRotY - cameraRotY;
      const dy = targetRotX - cameraRotX;

      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        cameraRotY += dx * 0.08;
        cameraRotX += dy * 0.08;
        updateCamera();
        animationFrame = requestAnimationFrame(step);
      } else {
        cameraRotY = targetRotY;
        cameraRotX = targetRotX;
        updateCamera();
        animationFrame = null;
      }
    }

    animationFrame = requestAnimationFrame(step);
  }

  // Affiche le fallback 2D
  function showFallback(message) {
    if (!fallback) return;
    fallback.style.display = "flex";
    fallback.innerHTML = `
      <div>
        <p>${message}</p>
        <button onclick="location.reload()">Recharger en mode 2D</button>
      </div>
    `;
    stage.style.display = "none";
  }

  function hideFallback() {
    if (!fallback) return;
    fallback.style.display = "none";
    stage.style.display = "";
  }

  // === Interaction caméra (pointer) ===

  function onPointerDown(e) {
    if (is3DSupported && !isReducedMotion && !isMobile) {
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startRotX = cameraRotX;
      startRotY = cameraRotY;
      container.style.cursor = "grabbing";
    }
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    targetRotY = startRotY + dx * 0.4;
    targetRotX = Math.max(0, Math.min(45, startRotX - dy * 0.4));
    updateCamera();
  }

  function onPointerUp() {
    if (isDragging) {
      isDragging = false;
      container.style.cursor = "";
      // Lisse vers la cible après relâchement
      animateCamera();
    }
  }

  function onWheel(e) {
    e.preventDefault();
    const zoomDelta = e.deltaY * 0.05;
    const perspective = parseFloat(getComputedStyle(container).perspective) || 1200;
    const newPerspective = Math.max(400, Math.min(2000, perspective + zoomDelta));
    container.style.perspective = `${newPerspective}px`;
  }

  // === Initialisation ===

  function init() {
    // Nettoie les ressources d'une éventuelle initialisation précédente (idempotence)
    destroy();

    if (!is3DSupported || isReducedMotion || isMobile) {
      showFallback(
        "La scène 3D n'est pas disponible sur cet appareil ou avec vos préférences de mouvement. "
        + "Utilisez la galerie classique depuis le menu Accueil."
      );
      return;
    }

    // Événements caméra
    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    container.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("resize", onResize);
    resizeListenerAttached = true;

    buildScene();
  }

  // Expose pour utilisation externe
  window.Scene3D = {
    init,
    selectPanel,
    updateCamera,
    buildScene,
    destroy,
  };

  document.addEventListener("DOMContentLoaded", init);
})();
