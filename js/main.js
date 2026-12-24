/**
 * =========================================================================
 *  ANINDITA DAS — PORTFOLIO INTERACTIVITY (js/main.js)
 * =========================================================================
 *  Handles:
 *   1. Rendering sections dynamically from PORTFOLIO_DATA (js/data.js)
 *   2. Active section highlighting + scroll progress + radial back-to-top
 *   3. Subtle parallax on the hero landscape
 *   4. Mobile navigation menu
 *   5. Skills category filter tabs
 *   6. Project details modal + live decimal/binary/hex converter preview
 *   7. Certificate lightbox preview modal (with Escape key support)
 *   8. Quick Jump Command Palette (Cmd+K / Ctrl+K)
 *   9. Twilight / Morning Washi theme toggle (persisted in localStorage)
 *  10. Live IST clock, Copy Email button, and honest mailto draft composer
 * =========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const data = PORTFOLIO_DATA;

  // ── 1. RENDER CONTENT FROM js/data.js ──────────────────────────────────
  function renderAbout() {
    document.getElementById("about-lead").textContent = data.about.lead;
    const paragraphsEl = document.getElementById("about-paragraphs");
    paragraphsEl.innerHTML = data.about.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

    document.getElementById("about-location").textContent = data.profile.location;
    document.getElementById("about-institution").textContent = data.profile.institution;
    document.getElementById("about-goal").textContent = data.profile.futureGoal;

    const highlightsEl = document.getElementById("about-highlights");
    highlightsEl.innerHTML = data.about.highlights
      .map(
        (item, idx) => `
          <div class="pillar-card glass-card reveal" style="transition-delay: ${idx * 80}ms;">
            <div class="pillar-top">
              <span class="pillar-label">${escapeHtml(item.label)}</span>
              <span class="pillar-num">${escapeHtml(item.chapter)}</span>
            </div>
            <h3 class="pillar-title">${escapeHtml(item.title)}</h3>
            <p class="pillar-detail">${escapeHtml(item.detail)}</p>
          </div>
        `
      )
      .join("");
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    grid.innerHTML = data.projects
      .map(
        (project, idx) => `
          <article class="project-card glass-card corner-frame reveal" style="transition-delay: ${idx * 100}ms;">
            <div class="project-media">
              <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy" />
              <div class="project-media-overlay" aria-hidden="true"></div>
              <span class="project-chapter-badge">${escapeHtml(project.chapter)}</span>
              <span class="project-type-badge">${escapeHtml(project.type)}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHtml(project.title)}</h3>
              <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
              <p class="project-summary">${escapeHtml(project.summary)}</p>
              <div class="tag-list" aria-label="Technologies and topics">
                ${project.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
              </div>
              <div class="project-actions">
                ${project.liveUrl ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                  <span>Inspect Details</span>
                </a>` : `<button type="button" class="btn btn-primary btn-sm" data-open-project="${escapeHtml(project.id)}">
                  <span>Inspect Details</span>
                </button>`}
                <a
                  href="${escapeHtml(project.repoUrl)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-secondary btn-sm"
                >
                  <span>GitHub Repo ↗</span>
                </a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderSkills() {
    const grid = document.getElementById("skills-grid");
    grid.innerHTML = data.skillGroups
      .map(
        (group, idx) => `
          <article class="skill-group-card glass-card reveal" data-skill-category="${escapeHtml(group.category)}" style="transition-delay: ${idx * 80}ms;">
            <div class="skill-group-header">
              <div>
                <h3 class="skill-group-title">${escapeHtml(group.category)}</h3>
                <p class="skill-group-desc">${escapeHtml(group.description)}</p>
              </div>
              <span class="skill-numeral" aria-hidden="true">${escapeHtml(group.chapter)}</span>
            </div>
            <div class="skill-list">
              ${group.skills
                .map((skill) => {
                  const isLearning = skill.level.toLowerCase().includes("learning");
                  return `
                    <div class="skill-item">
                      <div class="skill-item-top">
                        <span class="skill-name">${escapeHtml(skill.name)}</span>
                        <span class="proficiency-pill ${isLearning ? "learning" : ""}">
                          <span class="proficiency-dot" aria-hidden="true"></span>
                          ${escapeHtml(skill.level)}
                        </span>
                      </div>
                      <p class="skill-note">${escapeHtml(skill.note)}</p>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderEducation() {
    const timeline = document.getElementById("education-timeline");
    timeline.innerHTML = data.education
      .map(
        (edu, idx) => `
          <li class="timeline-item reveal" style="transition-delay: ${idx * 90}ms;">
            <span class="timeline-node ${edu.current ? "current" : ""}" aria-hidden="true"></span>
            <div class="timeline-card glass-card corner-frame">
              <div class="timeline-top">
                <span class="timeline-status">${escapeHtml(edu.status)}</span>
                <span class="timeline-highlight">${escapeHtml(edu.highlight)}</span>
              </div>
              <h3 class="timeline-institution">${escapeHtml(edu.institution)}</h3>
              <p class="timeline-credential">${escapeHtml(edu.credential)}</p>
              <p class="timeline-spec">${escapeHtml(edu.specialisation)}</p>
              <p class="timeline-desc">${escapeHtml(edu.description)}</p>
            </div>
          </li>
        `
      )
      .join("");
  }

  function renderCertificates() {
    const showcase = document.getElementById("cert-showcase");
    const featured = data.certificates.find((c) => c.featured);
    const others = data.certificates.filter((c) => !c.featured);

    const featuredHtml = featured
      ? `
        <article class="cert-featured-card glass-card corner-frame reveal">
          <button
            type="button"
            class="cert-frame-btn"
            data-open-cert="${escapeHtml(featured.id)}"
            aria-label="Enlarge preview of ${escapeHtml(featured.title)}"
          >
            <img src="${escapeHtml(featured.image)}" alt="${escapeHtml(featured.imageAlt)}" loading="lazy" />
          </button>
          <div class="cert-featured-info">
            <div class="cert-badge-row">
              <span class="cert-badge gold">★ ${escapeHtml(featured.badge)}</span>
              <span class="cert-badge">${escapeHtml(featured.category)}</span>
            </div>
            <h3 class="cert-title">${escapeHtml(featured.title)}</h3>
            <p class="cert-subtitle">${escapeHtml(featured.subtitle)}</p>
            <p class="cert-details">${escapeHtml(featured.details)}</p>
            <p class="cert-meta-line">${escapeHtml(featured.issuer)} · ${escapeHtml(featured.dateOrSession)}</p>
            <div class="cert-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-cert="${escapeHtml(featured.id)}">
                <span>Enlarge Preview</span>
              </button>
              <a
                href="${escapeHtml(featured.pdfUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary btn-sm"
              >
                <span>Open Original PDF ↗</span>
              </a>
            </div>
          </div>
        </article>
      `
      : "";

    const othersHtml = others
      .map(
        (cert, idx) => `
          <article class="cert-card glass-card reveal" style="transition-delay: ${idx * 100}ms;">
            <button
              type="button"
              class="cert-frame-btn"
              data-open-cert="${escapeHtml(cert.id)}"
              aria-label="Enlarge preview of ${escapeHtml(cert.title)}"
            >
              <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.imageAlt)}" loading="lazy" />
            </button>
            <div class="cert-badge-row">
              <span class="cert-badge">${escapeHtml(cert.badge)}</span>
            </div>
            <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
            <p class="cert-subtitle">${escapeHtml(cert.subtitle)}</p>
            <p class="cert-details">${escapeHtml(cert.details)}</p>
            <p class="cert-meta-line">${escapeHtml(cert.issuer)} · ${escapeHtml(cert.dateOrSession)}</p>
            <div class="cert-actions">
              <button type="button" class="btn btn-primary btn-sm" data-open-cert="${escapeHtml(cert.id)}">
                <span>Enlarge Preview</span>
              </button>
              <a
                href="${escapeHtml(cert.pdfUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-secondary btn-sm"
              >
                <span>Open Original PDF ↗</span>
              </a>
            </div>
          </article>
        `
      )
      .join("");

    showcase.innerHTML = `${featuredHtml}<div class="cert-subgrid">${othersHtml}</div>`;
  }

  function renderHobbies() {
    const grid = document.getElementById("hobbies-grid");
    grid.innerHTML = data.hobbies
      .map(
        (hobby, idx) => `
          <article class="hobby-card glass-card reveal" style="transition-delay: ${idx * 90}ms;">
            <div class="hobby-media">
              <img src="${escapeHtml(hobby.image)}" alt="${escapeHtml(hobby.imageAlt)}" loading="lazy" />
              <span class="hobby-num" aria-hidden="true">${escapeHtml(hobby.chapter)}</span>
            </div>
            <div class="hobby-body">
              <h3 class="hobby-title">${escapeHtml(hobby.title)}</h3>
              <p class="hobby-subtitle">${escapeHtml(hobby.subtitle)}</p>
              <p class="hobby-desc">${escapeHtml(hobby.description)}</p>
            </div>
          </article>
        `
      )
      .join("");
  }

  renderAbout();
  renderProjects();
  renderSkills();
  renderEducation();
  renderCertificates();
  renderHobbies();

  // ── 2. THEME TOGGLE (TWILIGHT / MORNING WASHI) ──────────────────────────
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("ad-portfolio-theme");
  if (savedTheme === "light") {
    document.documentElement.setAttribute("data-theme", "light");
    themeToggle.setAttribute("aria-label", "Switch to Twilight dark theme");
  }

  themeToggle.addEventListener("click", () => {
    const isLight = document.documentElement.getAttribute("data-theme") === "light";
    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("ad-portfolio-theme", "dark");
      themeToggle.setAttribute("aria-label", "Switch to Morning Washi light theme");
      showToast("Switched to Twilight theme");
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("ad-portfolio-theme", "light");
      themeToggle.setAttribute("aria-label", "Switch to Twilight dark theme");
      showToast("Switched to Morning Washi theme");
    }
  });

  // ── 3. LIVE INDIA STANDARD TIME CLOCK ──────────────────────────────────
  const clockEl = document.getElementById("live-clock");
  function updateClock() {
    if (!clockEl) return;
    try {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      clockEl.textContent = `IST · ${formatted.toUpperCase()}`;
    } catch {
      clockEl.style.display = "none";
    }
  }
  updateClock();
  window.setInterval(updateClock, 30000);

  // ── 4. MOBILE MENU ─────────────────────────────────────────────────────
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function setMobileMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileMenu.classList.toggle("open", open);
    mobileMenu.setAttribute("aria-hidden", String(!open));
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMobileMenu(!isOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  // ── 5. SCROLL PROGRESS, RADIAL BACK-TO-TOP, HEADER & HERO PARALLAX ─────
  const siteHeader = document.getElementById("site-header");
  const scrollProgress = document.getElementById("scroll-progress");
  const radialBtn = document.getElementById("radial-top-btn");
  const radialProgress = document.getElementById("radial-progress");
  const radialLabel = document.getElementById("radial-label");
  const heroBg = document.getElementById("hero-bg");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const ringCircumference = 2 * Math.PI * 20;

  const siteFooter = document.querySelector(".site-footer");
  let footerVisible = false;
  if (siteFooter && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        footerVisible = entries.some((entry) => entry.isIntersecting);
        handleScroll();
      },
      { threshold: 0.1 }
    ).observe(siteFooter);
  }

  let scrollTicking = false;
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));

    siteHeader.classList.toggle("scrolled", scrollTop > 40);
        if (scrollProgress) scrollProgress.style.width = `${pct}%`;

    // Hide floating radial button once the footer (which has its own Top link) is visible
        if (radialBtn && radialProgress && radialLabel) {
         radialBtn.classList.toggle("visible", scrollTop > 320 && !footerVisible);
         const dashOffset = ringCircumference - (pct / 100) * ringCircumference;
         radialProgress.style.strokeDashoffset = String(dashOffset);
         radialLabel.textContent = pct > 96 ? "↑" : `${Math.round(pct)}%`;
       }

    if (heroBg && !prefersReducedMotion && scrollTop < window.innerHeight * 1.2) {
      heroBg.style.transform = `translate3d(0, ${scrollTop * 0.22}px, 0)`;
    }
    scrollTicking = false;
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        window.requestAnimationFrame(handleScroll);
        scrollTicking = true;
      }
    },
    { passive: true }
  );
  handleScroll();

  // ── 6. ACTIVE SECTION HIGHLIGHTING ─────────────────────────────────────
  const sections = document.querySelectorAll("main section[id]");
  const navTargets = document.querySelectorAll("[data-section]");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.id;
          navTargets.forEach((el) => {
            el.classList.toggle("active", el.getAttribute("data-section") === activeId);
          });
        }
      });
    },
    { rootMargin: "-32% 0px -56% 0px", threshold: 0 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  // ── 7. SCROLL REVEAL OBSERVER ──────────────────────────────────────────
  const revealItems = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => revealObserver.observe(el));
  }

  // ── 8. SKILLS FILTER TABS ──────────────────────────────────────────────
  const filterBtns = document.querySelectorAll("[data-skill-filter]");
  const skillCards = document.querySelectorAll("[data-skill-category]");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-skill-filter");
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", String(isActive));
      });
      skillCards.forEach((card) => {
        const matches = selected === "all" || card.getAttribute("data-skill-category") === selected;
        card.hidden = !matches;
      });
    });
  });

  // ── 9. MODALS: HELPERS ─────────────────────────────────────────────────
  let lastFocusedEl = null;

  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    modal.setAttribute("data-open", "true");
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close, .cmd-input");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("data-open", "false");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => closeModal(btn.getAttribute("data-close-modal")));
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // ── 10. PROJECT DETAILS MODAL (+ LIVE NUMBER CONVERTER) ────────────────
  function openProjectModal(projectId) {
    const project = data.projects.find((p) => p.id === projectId);
    if (!project) return;

    const converterHtml =
      project.interactive === "number-converter"
        ? `
          <div class="converter-box">
            <h4 class="converter-title">Try the Number Converter (Live Demo)</h4>
            <p class="converter-sub">Inspired by <code>mission-05-numbers-data/number_converter.py</code> — enter any positive whole number.</p>
            <div class="converter-row">
              <label for="dec-input" class="sr-only">Decimal number</label>
              <input id="dec-input" class="converter-input" type="number" min="0" step="1" value="42" placeholder="Enter a decimal number" />
              <button type="button" class="btn btn-primary btn-sm" id="convert-btn">Convert</button>
            </div>
            <div class="converter-outputs">
              <div class="converter-out-card">
                <span class="converter-out-label">Binary (Base 2)</span>
                <span class="converter-out-value" id="bin-output">101010</span>
              </div>
              <div class="converter-out-card">
                <span class="converter-out-label">Hexadecimal (Base 16)</span>
                <span class="converter-out-value" id="hex-output">2A</span>
              </div>
            </div>
          </div>
        `
        : "";

    const body = document.getElementById("project-modal-body");
    body.innerHTML = `
      <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" class="modal-hero-img" />
      <div class="cert-badge-row">
        <span class="cert-badge gold">${escapeHtml(project.chapter)}</span>
        <span class="cert-badge">${escapeHtml(project.type)}</span>
      </div>
      <h3 id="project-modal-title" class="cert-title">${escapeHtml(project.title)}</h3>
      <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
      <p class="cert-details">${escapeHtml(project.summary)}</p>

      <div class="modal-section">
        <h4>Purpose</h4>
        <p>${escapeHtml(project.details.purpose)}</p>
      </div>

      <div class="modal-section">
        <h4>Problem It Addresses</h4>
        <p>${escapeHtml(project.details.problem)}</p>
      </div>

      <div class="modal-section">
        <h4>How It Works</h4>
        <ul>
          ${project.details.howItWorks.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ul>
      </div>

      <div class="modal-section">
        <h4>What I Learned</h4>
        <p>${escapeHtml(project.details.learned)}</p>
      </div>

      ${converterHtml}

      <div class="modal-section">
        <p class="cert-meta-line" style="margin-bottom: 16px;">Note: ${escapeHtml(project.details.note)}</p>
        <div class="cert-actions">
          <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <span>View ${escapeHtml(project.repoName)} on GitHub ↗</span>
          </a>
          <button type="button" class="btn btn-secondary btn-sm" id="modal-close-inline">Close</button>
        </div>
      </div>
    `;

    openModal("project-modal");

    document.getElementById("modal-close-inline").addEventListener("click", () => closeModal("project-modal"));

    if (project.interactive === "number-converter") {
      const decInput = document.getElementById("dec-input");
      const binOut = document.getElementById("bin-output");
      const hexOut = document.getElementById("hex-output");
      const updateConversion = () => {
        const raw = decInput.value.trim();
        if (raw === "" || !/^\d+$/.test(raw)) {
          binOut.textContent = "Enter a positive integer";
          hexOut.textContent = "—";
          return;
        }
        const n = Number(raw);
        if (!Number.isSafeInteger(n)) {
          binOut.textContent = "Number too large";
          hexOut.textContent = "—";
          return;
        }
        binOut.textContent = n.toString(2);
        hexOut.textContent = n.toString(16).toUpperCase();
      };
      document.getElementById("convert-btn").addEventListener("click", updateConversion);
      decInput.addEventListener("input", updateConversion);
    }
  }

  // ── 11. CERTIFICATE LIGHTBOX MODAL ─────────────────────────────────────
  function openCertModal(certId) {
    const cert = data.certificates.find((c) => c.id === certId);
    if (!cert) return;

    const body = document.getElementById("cert-modal-body");
    body.innerHTML = `
      <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.imageAlt)}" class="cert-lightbox-img" />
      <div class="cert-lightbox-footer">
        <div>
          <h3 id="cert-modal-title" class="cert-title" style="font-size: 1.25rem; margin-bottom: 4px;">${escapeHtml(cert.title)}</h3>
          <p class="cert-meta-line" style="margin: 0;">${escapeHtml(cert.issuer)} · ${escapeHtml(cert.dateOrSession)}</p>
        </div>
        <div class="cert-actions">
          <a href="${escapeHtml(cert.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
            <span>Open Original PDF ↗</span>
          </a>
        </div>
      </div>
    `;
    openModal("cert-modal");
  }

  // Event delegation for dynamically rendered project & certificate buttons
  document.addEventListener("click", (e) => {
    const projectTrigger = e.target.closest("[data-open-project]");
    if (projectTrigger) {
      openProjectModal(projectTrigger.getAttribute("data-open-project"));
      return;
    }
    const certTrigger = e.target.closest("[data-open-cert]");
    if (certTrigger) {
      openCertModal(certTrigger.getAttribute("data-open-cert"));
    }
  });

  // ── 12. QUICK JUMP COMMAND PALETTE (CMD+K / CTRL+K) ────────────────────
  const cmdTrigger = document.getElementById("cmd-trigger");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");

  const commands = [
    { label: "Home — Prologue", group: "Section", action: () => scrollToSection("home") },
    { label: "About Me — The Story So Far", group: "Section", action: () => scrollToSection("about") },
    { label: "Projects — Selected Explorations", group: "Section", action: () => scrollToSection("projects") },
    { label: "Skills — Tools & Foundations", group: "Section", action: () => scrollToSection("skills") },
    { label: "Education — Academic Journey", group: "Section", action: () => scrollToSection("education") },
    { label: "Certificates & Honours", group: "Section", action: () => scrollToSection("certificates") },
    { label: "Hobbies — Beyond Code", group: "Section", action: () => scrollToSection("hobbies") },
    { label: "Contact — Let's Connect", group: "Section", action: () => scrollToSection("contact") },
    ...data.projects.map((p) => ({
      label: `Inspect Project: ${p.title}`,
      group: "Project",
      action: () => openProjectModal(p.id),
    })),
    ...data.certificates.map((c) => ({
      label: `Preview Certificate: ${c.title}`,
      group: "Certificate",
      action: () => openCertModal(c.id),
    })),
    { label: "Copy Email Address", group: "Action", action: () => copyEmailAddress() },
    { label: "Toggle Twilight / Morning Washi Theme", group: "Theme", action: () => themeToggle.click() },
  ];

  function scrollToSection(id) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
  }

  function renderCmdResults(query = "") {
    const q = query.trim().toLowerCase();
    const matches = commands.filter(
      (cmd) => cmd.label.toLowerCase().includes(q) || cmd.group.toLowerCase().includes(q)
    );
    if (!matches.length) {
      cmdResults.innerHTML = `<p style="padding: 16px; margin: 0; color: var(--ink-muted); font-size: 0.9rem;">No matching destinations for "${escapeHtml(query)}".</p>`;
      return;
    }
    cmdResults.innerHTML = matches
      .map(
        (cmd, idx) => `
          <button type="button" class="cmd-item" role="option" data-cmd-index="${idx}">
            <span class="cmd-item-title">${escapeHtml(cmd.label)}</span>
            <span class="cmd-item-group">${escapeHtml(cmd.group)}</span>
          </button>
        `
      )
      .join("");

    cmdResults.querySelectorAll("[data-cmd-index]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = matches[Number(btn.getAttribute("data-cmd-index"))];
        closeModal("cmd-modal");
        if (chosen) chosen.action();
      });
    });
  }

  cmdTrigger.addEventListener("click", () => {
    cmdInput.value = "";
    renderCmdResults("");
    openModal("cmd-modal");
  });

  cmdInput.addEventListener("input", () => renderCmdResults(cmdInput.value));

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      cmdInput.value = "";
      renderCmdResults("");
      openModal("cmd-modal");
    } else if (e.key === "Escape") {
      closeModal("project-modal");
      closeModal("cert-modal");
      closeModal("cmd-modal");
      setMobileMenu(false);
    }
  });

  // ── 13. COPY EMAIL BUTTON ──────────────────────────────────────────────
  const copyBtn = document.getElementById("copy-email-btn");
  const copyLabel = document.getElementById("copy-email-label");

  async function copyEmailAddress() {
    const email = data.profile.email;
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = email;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    if (copyLabel) {
      copyLabel.textContent = "Copied!";
      window.setTimeout(() => {
        copyLabel.textContent = "Copy Address";
      }, 2200);
    }
    showToast(`Copied ${email}`);
  }

  if (copyBtn) copyBtn.addEventListener("click", copyEmailAddress);

  // ── 14. HONEST MAILTO DRAFT FORM (NO FAKE BACKEND) ─────────────────────
  const draftForm = document.getElementById("email-draft-form");
  const feedback = document.getElementById("form-feedback");

  if (draftForm) {
    draftForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = draftForm.name.value.trim();
      const subject = draftForm.subject.value.trim();
      const message = draftForm.message.value.trim();

      if (!name || !subject || !message) {
        feedback.textContent = "Please fill in your name, subject, and message before drafting the email.";
        feedback.classList.remove("ok");
        return;
      }

      const bodyText = `Hi Anindita,\n\n${message}\n\n— ${name}`;
      const mailtoUrl = `mailto:${encodeURIComponent(data.profile.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      feedback.textContent = "Opening your email app with your pre-filled draft...";
      feedback.classList.add("ok");
      window.location.href = mailtoUrl;
    });
  }

  // ── 15. TOAST HELPER & ESCAPE UTILITY ──────────────────────────────────
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    toastEl.setAttribute("aria-hidden", "false");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("show");
      toastEl.setAttribute("aria-hidden", "true");
    }, 2600);
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
});
