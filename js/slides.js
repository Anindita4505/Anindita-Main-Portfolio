/**
 * =========================================================================
 *  CINEMATIC SLIDE DECK CONTROLLER (js/slides.js)
 * =========================================================================
 *  Manages all 8 full-screen scenes:
 *   - Previous / Next buttons & clickable dots / header links
 *   - Keyboard navigation (ArrowLeft/Right, PageUp/Down, Space, Home, End, 1-8)
 *   - Throttled mouse wheel (scrolls tall inner content first, transitions at edges)
 *   - Touch swipe left / right on mobile (ignores vertical scrolling & sliders)
 *   - Animated progress bar & 01 / 08 indicator
 *   - URL hash synchronization (#home .. #contact)
 *   - Live ambient audio UI synchronization (js/audio.js)
 * =========================================================================
 */

(function initSlideDeck() {
  const slides = Array.from(document.querySelectorAll(".slide"));
  if (!slides.length) return;

  const total = slides.length;
  const counterCurrent = document.getElementById("slide-counter-current");
  const counterTotal = document.getElementById("slide-counter-total");
  const counterTitle = document.getElementById("slide-counter-title");
  const progressBar = document.getElementById("scene-progress");
  const prevBtn = document.getElementById("prev-slide-btn");
  const nextBtn = document.getElementById("next-slide-btn");
  const dockDots = Array.from(document.querySelectorAll(".dock-dot"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link, .mobile-nav-link"));

  let currentIndex = 0;
  let isTransitioning = false;
  let wheelCooldownUntil = 0;

  if (counterTotal) counterTotal.textContent = String(total).padStart(2, "0");

  function findIndexByHash(hash) {
    const clean = (hash || "").replace(/^#/, "").trim();
    if (!clean) return 0;
    const found = slides.findIndex((s) => s.id === clean);
    return found >= 0 ? found : 0;
  }

  function updateChrome() {
    const activeSlide = slides[currentIndex];
    const title = activeSlide.getAttribute("data-slide-title") || "";
    const pct = total > 1 ? ((currentIndex + 1) / total) * 100 : 100;

    if (counterCurrent) counterCurrent.textContent = String(currentIndex + 1).padStart(2, "0");
    if (counterTitle) counterTitle.textContent = title;
    if (progressBar) progressBar.style.width = `${pct}%`;

    if (prevBtn) prevBtn.disabled = currentIndex === 0;
    if (nextBtn) nextBtn.disabled = currentIndex === total - 1;

    dockDots.forEach((dot, i) => {
      const active = i === currentIndex;
      dot.classList.toggle("active", active);
      dot.setAttribute("aria-selected", String(active));
    });

    navLinks.forEach((link) => {
      const idx = Number(link.getAttribute("data-go-slide"));
      link.classList.toggle("active", idx === currentIndex);
    });

    // Update URL hash cleanly without jumping scroll position
    if (activeSlide.id && history.replaceState) {
      history.replaceState(null, "", `#${activeSlide.id}`);
    }
  }

  function goTo(targetIndex, options = {}) {
    const clamped = Math.max(0, Math.min(total - 1, Number(targetIndex)));
    if (clamped === currentIndex && !options.force) return;
    if (isTransitioning && !options.force) return;

    const direction = clamped > currentIndex ? 1 : -1;
    const outgoing = slides[currentIndex];
    const incoming = slides[clamped];

    isTransitioning = true;

    // Position incoming slide off-stage on the proper side before animating in
    incoming.classList.remove("active", "exit-left", "exit-right", "prepare-left", "prepare-right");
    incoming.classList.add(direction > 0 ? "prepare-right" : "prepare-left");
    // Force reflow so browser registers starting transform
    void incoming.offsetWidth;

    const scroller = incoming.querySelector(".slide-scroll");
    if (scroller) scroller.scrollTop = 0;

    outgoing.classList.remove("active");
    outgoing.classList.add(direction > 0 ? "exit-left" : "exit-right");
    outgoing.setAttribute("aria-hidden", "true");

    incoming.classList.remove("prepare-left", "prepare-right");
    incoming.classList.add("active");
    incoming.setAttribute("aria-hidden", "false");

    currentIndex = clamped;
    updateChrome();

    // Subtle parallax nudge on mouse-driven canvas isn't needed; unlock after transition
    window.setTimeout(() => {
      outgoing.classList.remove("exit-left", "exit-right");
      isTransitioning = false;
    }, 680);
  }

  function next() {
    if (currentIndex < total - 1) goTo(currentIndex + 1);
  }

  function prev() {
    if (currentIndex > 0) goTo(currentIndex - 1);
  }

  function isAnyModalOpen() {
    return Boolean(document.querySelector(".modal-backdrop:not([hidden])"));
  }

  // Click bindings: buttons, dots, header & mobile nav links
  if (prevBtn) prevBtn.addEventListener("click", prev);
  if (nextBtn) nextBtn.addEventListener("click", next);

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-go-slide]");
    if (!trigger) return;
    e.preventDefault();
    const targetIdx = Number(trigger.getAttribute("data-go-slide"));
    goTo(targetIdx);

    // Close mobile menu drawer if open
    const mobileMenu = document.getElementById("mobile-menu");
    const menuToggle = document.getElementById("menu-toggle");
    if (mobileMenu && mobileMenu.classList.contains("open")) {
      mobileMenu.classList.remove("open");
      mobileMenu.setAttribute("aria-hidden", "true");
      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open scene navigation menu");
      }
    }
  });

  // Hero "Enter the Journey" CTA — advances smoothly to Scene 02 (and gently starts music if not muted & wanted)
  const enterBtn = document.getElementById("enter-experience-btn");
  if (enterBtn) {
    enterBtn.addEventListener("click", () => {
      goTo(1);
    });
  }

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (isAnyModalOpen()) return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (["input", "textarea", "select", "button"].includes(tag) && e.key === " ") return;
    if (["input", "textarea", "select"].includes(tag)) return;

    if (e.key === "ArrowRight" || e.key === "PageDown") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
      e.preventDefault();
      prev();
    } else if (e.key === " ") {
      e.preventDefault();
      if (e.shiftKey) prev();
      else next();
    } else if (e.key === "Home") {
      e.preventDefault();
      goTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goTo(total - 1);
    } else if (/^[1-8]$/.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) {
      goTo(Number(e.key) - 1);
    }
  });

  // Intelligent throttled mouse-wheel navigation:
  // If the current slide overflows vertically, let the user scroll inside it first.
  window.addEventListener(
    "wheel",
    (e) => {
      if (isAnyModalOpen()) return;
      const now = Date.now();
      if (now < wheelCooldownUntil || isTransitioning) return;

      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (Math.abs(delta) < 28) return;

      const scroller = slides[currentIndex].querySelector(".slide-scroll");
      if (scroller && Math.abs(e.deltaY) >= Math.abs(e.deltaX)) {
        const atTop = scroller.scrollTop <= 2;
        const atBottom = scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 4;
        if (delta > 0 && !atBottom) return;
        if (delta < 0 && !atTop) return;
      }

      wheelCooldownUntil = now + 900;
      if (delta > 0) next();
      else prev();
    },
    { passive: true }
  );

  // Touch swipe navigation on mobile (horizontal left/right swipe only)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchActive = false;

  const stage = document.getElementById("slide-stage");
  if (stage) {
    stage.addEventListener(
      "touchstart",
      (e) => {
        if (isAnyModalOpen()) return;
        if (e.target.closest("input, textarea, select, .audio-pill")) return;
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
        touchActive = true;
      },
      { passive: true }
    );

    stage.addEventListener(
      "touchend",
      (e) => {
        if (!touchActive || isAnyModalOpen()) return;
        touchActive = false;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.35) return;
        if (dx < 0) next();
        else prev();
      },
      { passive: true }
    );
  }

  // Browser back/forward hash sync
  window.addEventListener("hashchange", () => {
    const idx = findIndexByHash(window.location.hash);
    if (idx !== currentIndex) goTo(idx);
  });

  // Initialize starting scene from URL hash (defaults to Scene 01)
  const initialIndex = findIndexByHash(window.location.hash);
  if (initialIndex !== 0) {
    slides[0].classList.remove("active");
    slides[0].setAttribute("aria-hidden", "true");
    slides[initialIndex].classList.add("active");
    slides[initialIndex].setAttribute("aria-hidden", "false");
    currentIndex = initialIndex;
  }
  updateChrome();

  // Wire up Ambient Audio UI controls
  const audioPill = document.getElementById("audio-pill");
  const audioToggleBtn = document.getElementById("audio-toggle-btn");
  const audioStateLabel = document.getElementById("audio-state-label");
  const audioMuteBtn = document.getElementById("audio-mute-btn");
  const audioSlider = document.getElementById("audio-volume-slider");
  const heroMusicCta = document.getElementById("hero-music-cta");
  const heroMusicCtaLabel = document.getElementById("hero-music-cta-label");

  function syncAudioUI(state) {
    const { isPlaying, isMuted, volume } = state;
    if (audioPill) {
      audioPill.classList.toggle("playing", isPlaying);
      audioPill.classList.toggle("muted", isMuted);
    }
    if (audioToggleBtn) {
      audioToggleBtn.setAttribute("aria-pressed", String(isPlaying));
      audioToggleBtn.setAttribute(
        "aria-label",
        isPlaying ? "Pause ambient background music" : "Play ambient background music"
      );
    }
    if (audioStateLabel) {
      audioStateLabel.textContent = isPlaying ? (isMuted ? "Muted" : "Music On") : "Music Off";
    }
    if (audioMuteBtn) {
      audioMuteBtn.setAttribute("aria-pressed", String(isMuted));
      audioMuteBtn.setAttribute("aria-label", isMuted ? "Unmute background music" : "Mute background music");
    }
    if (audioSlider && document.activeElement !== audioSlider) {
      audioSlider.value = String(isMuted ? 0 : volume);
    }
    if (heroMusicCtaLabel) {
      heroMusicCtaLabel.textContent = isPlaying ? "Pause Ambient Music" : "Play Ambient Music";
    }
  }

  if (window.AmbientAudio) {
    syncAudioUI(window.AmbientAudio.getState());
    if (audioToggleBtn) audioToggleBtn.addEventListener("click", () => window.AmbientAudio.toggle());
    if (heroMusicCta) heroMusicCta.addEventListener("click", () => window.AmbientAudio.toggle());
    if (audioMuteBtn) audioMuteBtn.addEventListener("click", () => window.AmbientAudio.toggleMute());
    if (audioSlider) {
      audioSlider.addEventListener("input", (e) => {
        window.AmbientAudio.setVolume(e.target.value);
      });
    }
    window.addEventListener("ambient-audio-change", (e) => syncAudioUI(e.detail));
  }

  // Expose API globally so Command Palette (main.js) can jump directly to any scene
  window.SlideDeck = {
    goTo,
    next,
    prev,
    getIndex: () => currentIndex,
    getTotal: () => total,
  };
})();
