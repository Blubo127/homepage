(function () {
  "use strict";
  const SITE_DATA = window.SITE_DATA;
  if (!SITE_DATA) return;

  /* ==========================================================================
     Inline SVG Icons
     ========================================================================== */
  const ICONS = {
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    file: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" x2="8" y1="13" y2="13"/><line x1="16" x2="8" y1="17" y2="17"/></svg>`,
    scholar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1-.02-1.96-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.96 10.96 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.07.78 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    building: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    external: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" x2="21" y1="14" y2="3"/></svg>`,
    quote: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 3 20 12 6 21 6 3"/></svg>`,
    chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6"/></svg>`,
    compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    briefcase: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="14" x="2" y="7" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`,
  };

  /* ==========================================================================
     State
     ========================================================================== */
  const state = {
    lang: document.documentElement.dataset.defaultLang === "zh" ? "zh" : "en",
    theme: "light",
    pubFilter: "all",
    projectFilter: "all",
    newsExpanded: false,
    openBibtexId: null,
    scholarData: null,
    mobileMenuOpen: false,
  };

  let toastTimer = null;
  let scrollObserver = null;

  /* ==========================================================================
     Utilities
     ========================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast(text);
    }
  }

  function initTheme() {
    const saved = localStorage.getItem("nlpz-theme");
    state.theme = saved === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", state.theme);
    localStorage.setItem("nlpz-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) btn.innerHTML = state.theme === "dark" ? ICONS.sun : ICONS.moon;
  }

  function formatAuthors(authors) {
    return authors
      .map((author) => {
        const isMe = author.includes("Panzhong Lu") || author.includes("卢攀忠");
        const formatted = escapeHtml(author).replace(/\*/g, "<sup>*</sup>");
        return isMe ? `<span class="me">${formatted}</span>` : formatted;
      })
      .join(", ");
  }

  function getFilteredPublications() {
    const pubs = SITE_DATA.publications;
    if (state.pubFilter === "conference") {
      return pubs.filter((p) => p.type === "conference");
    }
    if (state.pubFilter === "preprint") {
      return pubs.filter((p) => p.type === "preprint");
    }
    return pubs;
  }

  function getPubFilterCount(key) {
    const pubs = SITE_DATA.publications;
    if (key === "conference") return pubs.filter((p) => p.type === "conference").length;
    if (key === "preprint") return pubs.filter((p) => p.type === "preprint").length;
    return pubs.length;
  }

  function getFilteredProjects() {
    if (state.projectFilter === "all") return SITE_DATA.projects;
    return SITE_DATA.projects.filter((p) => p.category === state.projectFilter);
  }

  function getProjectFilterCount(key) {
    if (key === "all") return SITE_DATA.projects.length;
    return SITE_DATA.projects.filter((p) => p.category === key).length;
  }

  /* ==========================================================================
     Renderers
     ========================================================================== */
  function renderHeader(t) {
    const otherLangHref = state.lang === "en" ? "zh.html" : "index.html";
    const navItems = t.nav
      .map((item) => `<li><a href="#${item.id}" data-nav="${item.id}">${item.label}</a></li>`)
      .join("");

    return `
      <header class="site-header" id="top">
        <div class="container header-inner">
          <a href="#top" class="brand">
            <img src="${SITE_DATA.meta.favicon}" alt="${escapeHtml(t.brandName)}" class="brand-icon" />
            <span>${escapeHtml(t.brandName)}</span>
          </a>

          <nav aria-label="${escapeHtml(t.menuLabel)}">
            <ul class="nav-links">${navItems}</ul>
          </nav>

          <div class="header-actions">
            <a href="${otherLangHref}" class="pill-btn" id="lang-toggle" title="${escapeHtml(t.langToggleTitle)}">
              ${escapeHtml(t.langToggle)}
            </a>
            <button type="button" class="icon-btn" id="theme-toggle" aria-label="${escapeHtml(t.themeToggleTitle)}" title="${escapeHtml(t.themeToggleTitle)}">
              ${state.theme === "dark" ? ICONS.sun : ICONS.moon}
            </button>
            <button type="button" class="icon-btn mobile-menu-btn" id="mobile-menu-toggle" aria-label="${escapeHtml(t.menuLabel)}" aria-expanded="${state.mobileMenuOpen}">
              ${state.mobileMenuOpen ? ICONS.close : ICONS.menu}
            </button>
          </div>
        </div>
      </header>
      <div class="mobile-drawer ${state.mobileMenuOpen ? "open" : ""}" id="mobile-drawer">
        <ul>${navItems}</ul>
      </div>
    `;
  }

  function renderHero(t) {
    const m = SITE_DATA.meta;
    const h = t.hero;

    return `
      <section class="hero">
        <div class="container">
          <div class="hero-grid">
            <div>
              <div class="hero-name-row">
                <h1 class="hero-name">${escapeHtml(h.name)}</h1>
                <span class="hero-alt-name">${escapeHtml(h.altName)}</span>
              </div>

              <p class="hero-position">${escapeHtml(h.position)}</p>

              <div class="hero-meta">
                <div class="hero-meta-line">${ICONS.building}<span>${h.affiliationHtml}</span></div>
                <div class="hero-meta-line">${ICONS.user}<span>${h.advisorHtml}</span></div>
                <div class="hero-meta-line">
                  ${ICONS.pin}<span>${escapeHtml(h.location)}</span>
                  <span aria-hidden="true">·</span>
                  ${ICONS.mail}
                  <a href="mailto:${m.email}">${m.email.replace("@", "[at]")}</a>
                  <button type="button" class="email-copy-btn" id="copy-email-btn" title="${escapeHtml(t.copyEmail)}">
                    ${ICONS.copy}<span>${escapeHtml(t.copyEmail)}</span>
                  </button>
                </div>
              </div>

              <div class="hero-actions">
                <a href="${m.cvUrl}" target="_blank" rel="noopener" class="btn btn-primary">
                  ${ICONS.file}<span>${escapeHtml(h.cvBtn)}</span>
                </a>
                <a href="${m.scholarUrl}" target="_blank" rel="noopener" class="btn">
                  ${ICONS.scholar}<span>${escapeHtml(h.scholarBtn)}</span>
                </a>
                <a href="${m.githubUrl}" target="_blank" rel="noopener" class="btn">
                  ${ICONS.github}<span>${escapeHtml(h.githubBtn)}</span>
                </a>
                <a href="${m.twitterUrl}" target="_blank" rel="noopener" class="btn">
                  ${ICONS.twitter}<span>${escapeHtml(h.twitterBtn)}</span>
                </a>
              </div>
            </div>

            <div class="hero-photo-wrap">
              <img src="${m.avatar}" alt="${escapeHtml(h.name)}" class="hero-photo" />
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderAbout(t) {
    const paragraphs = t.about.paragraphs.map((p) => `<p>${p}</p>`).join("");
    return `
      <section class="section" id="about">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.about)}</h2>
          </div>
          <div class="bio-text">${paragraphs}</div>
        </div>
      </section>
    `;
  }

  function renderNews(t) {
    const limit = 5;
    const items = SITE_DATA.news
      .map((item, idx) => {
        const hidden = !state.newsExpanded && idx >= limit ? "hidden" : "";
        const text = state.lang === "zh" ? item.zh : item.en;
        return `
          <li class="news-item ${hidden}">
            <span class="news-date">${escapeHtml(item.date)}</span>
            <span class="news-text">${text}</span>
          </li>`;
      })
      .join("");

    const toggleBtn =
      SITE_DATA.news.length > limit
        ? `<div class="news-toggle-wrap">
            <button type="button" class="text-toggle-btn" id="news-toggle-btn">
              ${escapeHtml(
                state.newsExpanded
                  ? t.newsControls.showLess
                  : `${t.newsControls.showAll} (${SITE_DATA.news.length})`
              )}
            </button>
          </div>`
        : "";

    return `
      <section class="section" id="news">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.news)}</h2>
          </div>
          <ul class="news-list">${items}</ul>
          ${toggleBtn}
        </div>
      </section>
    `;
  }

  function renderPublications(t) {
    const pc = t.pubControls;
    const filters = pc.filters
      .map((f) => {
        const active = state.pubFilter === f.key ? "active" : "";
        const count = getPubFilterCount(f.key);
        return `<button type="button" class="filter-pill ${active}" data-pub-filter="${f.key}">
          ${escapeHtml(f.label)}<span class="filter-count">${count}</span>
        </button>`;
      })
      .join("");

    const hasScholar =
      state.scholarData &&
      (state.scholarData.citations > 0 ||
        state.scholarData.h_index > 0 ||
        state.scholarData.i10_index > 0);

    const rows = getFilteredPublications()
      .map((pub) => {
        const tldr = state.lang === "zh" ? pub.tldrZh : pub.tldrEn;
        const isBibOpen = state.openBibtexId === pub.id;
        const isPreprint = pub.type === "preprint";

        const linkChips = pub.links
          .map(
            (l) => `
            <a href="${l.url}" target="_blank" rel="noopener" class="chip-link">
              ${ICONS.external}<span>${escapeHtml(l.label)}</span>
            </a>`
          )
          .join("");

        return `
          <article class="pub-item">
            <div class="pub-meta-row">
              <span class="venue-tag ${isPreprint ? "is-preprint" : ""}">${escapeHtml(pub.venue)}</span>
              <span class="pub-track">${escapeHtml(pub.venueDetail)}</span>
            </div>
            <h3 class="pub-title">
              <a href="${pub.url}" target="_blank" rel="noopener">${escapeHtml(pub.title)}</a>
            </h3>
            <p class="pub-authors">${formatAuthors(pub.authors)}</p>
            <p class="pub-tldr">${escapeHtml(tldr)}</p>
            <div class="pub-actions">
              ${linkChips}
              <button type="button" class="chip-link" data-bibtex-toggle="${pub.id}">
                ${ICONS.quote}<span>${escapeHtml(pc.bibtexBtn)}</span>
              </button>
            </div>
            <div class="bibtex-box ${isBibOpen ? "open" : ""}" id="bib-${pub.id}">
              <pre>${escapeHtml(pub.bibtex)}</pre>
              <button type="button" class="bibtex-copy-btn" data-bibtex-copy="${pub.id}">
                ${escapeHtml(pc.copyBibtex)}
              </button>
            </div>
          </article>`;
      })
      .join("");

    return `
      <section class="section" id="publications">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.publications)}</h2>
            <p class="section-subtitle">
              ${escapeHtml(pc.subtitle)}
              <a href="${SITE_DATA.meta.scholarUrl}" target="_blank" rel="noopener">Google Scholar ↗</a>
              · ${escapeHtml(pc.equalNote)}
            </p>
          </div>

          <div class="controls-bar">
            <div class="filter-pills">${filters}</div>
            <div class="scholar-pill ${hasScholar ? "visible" : ""}" id="scholar-pill">
              ${hasScholar ? pc.scholarLabel(state.scholarData) : ""}
            </div>
          </div>

          <div class="pub-list">${rows}</div>
        </div>
      </section>
    `;
  }

  function renderProjectCover(proj) {
    if (proj.image) {
      const isContain = proj.id === "vdm" || proj.id === "vln-real";
      return `
        <div class="project-media ${isContain ? "contain-media" : ""}">
          <img src="${proj.image}" alt="${escapeHtml(proj.titleEn)}" loading="lazy" />
        </div>`;
    }

    const coverMeta = {
      airaxiv: { icon: ICONS.sparkles, title: "AiraXiv", sub: "Human & AI Scientists · MCP" },
      voycard: { icon: ICONS.compass, title: "Voycard", sub: "AI Travel Companion" },
      careersim: { icon: ICONS.briefcase, title: "CareerSim", sub: "Career Simulation" },
    }[proj.coverType] || { icon: ICONS.sparkles, title: proj.titleEn, sub: proj.year };

    return `
      <div class="project-media">
        <div class="cover-art">
          ${coverMeta.icon}
          <div class="cover-art-title">${escapeHtml(coverMeta.title)}</div>
          <div class="cover-art-sub">${escapeHtml(coverMeta.sub)}</div>
        </div>
      </div>`;
  }

  function renderProjects(t) {
    const pc = t.projectControls;
    const filters = pc.filters
      .map((f) => {
        const active = state.projectFilter === f.key ? "active" : "";
        const count = getProjectFilterCount(f.key);
        return `<button type="button" class="filter-pill ${active}" data-project-filter="${f.key}">
          ${escapeHtml(f.label)}<span class="filter-count">${count}</span>
        </button>`;
      })
      .join("");

    const cards = getFilteredProjects()
      .map((proj) => {
        const title = state.lang === "zh" ? proj.titleZh : proj.titleEn;
        const role = state.lang === "zh" ? proj.roleZh : proj.roleEn;
        const desc = state.lang === "zh" ? proj.descZh : proj.descEn;
        const tags = proj.tags
          .map((tag) => `<span class="tech-tag">${escapeHtml(tag)}</span>`)
          .join("");

        const links = proj.links
          .map((l) => {
            const label = state.lang === "zh" ? l.labelZh : l.labelEn;
            if (l.isVideo) {
              return `<button type="button" class="chip-link" data-video-url="${l.url}" data-video-title="${escapeHtml(title)}">
                ${ICONS.play}<span>${escapeHtml(label)}</span>
              </button>`;
            }
            return `<a href="${l.url}" target="_blank" rel="noopener" class="chip-link">
              ${ICONS.external}<span>${escapeHtml(label)}</span>
            </a>`;
          })
          .join("");

        return `
          <article class="project-card">
            ${renderProjectCover(proj)}
            <div class="project-body">
              <div class="project-title-row">
                <h3 class="project-title">${escapeHtml(title)}</h3>
                <span class="project-year">${escapeHtml(proj.year)}</span>
              </div>
              <div class="project-role">${escapeHtml(role)}</div>
              <p class="project-desc">${escapeHtml(desc)}</p>
              <div class="project-footer">
                <div class="tag-list">${tags}</div>
                ${links ? `<div class="project-links">${links}</div>` : ""}
              </div>
            </div>
          </article>`;
      })
      .join("");

    return `
      <section class="section" id="projects">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.projects)}</h2>
          </div>
          <div class="controls-bar">
            <div class="filter-pills">${filters}</div>
          </div>
          <div class="projects-grid">${cards}</div>
        </div>
      </section>
    `;
  }

  function renderExperience(t) {
    const items = SITE_DATA.education
      .map((ed) => {
        const period = state.lang === "zh" ? ed.periodZh : ed.period;
        const inst = state.lang === "zh" ? ed.institutionZh : ed.institutionEn;
        const role = state.lang === "zh" ? ed.roleZh : ed.roleEn;
        const loc = state.lang === "zh" ? ed.locationZh : ed.locationEn;
        const details = state.lang === "zh" ? ed.detailsZh : ed.detailsEn;

        return `
          <div class="timeline-item">
            <div class="timeline-top">
              <h3 class="timeline-inst">${escapeHtml(inst)}</h3>
              <span class="timeline-period">${escapeHtml(period)} · ${escapeHtml(loc)}</span>
            </div>
            <div class="timeline-role">${escapeHtml(role)}</div>
            <p class="timeline-details">${details}</p>
          </div>`;
      })
      .join("");

    return `
      <section class="section" id="experience">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.experience)}</h2>
          </div>
          <div class="timeline">${items}</div>
        </div>
      </section>
    `;
  }

  function renderPatents(t) {
    const ps = t.patentStatus;
    const items = SITE_DATA.patents
      .map((p) => {
        const title = state.lang === "zh" ? p.titleZh : p.titleEn;
        const inventors = state.lang === "zh" ? p.inventorsZh : p.inventorsEn;
        const date = state.lang === "zh" ? p.dateZh : p.dateEn;
        const statusText = p.status === "granted" ? ps.granted : ps.published;

        return `
          <article class="patent-item">
            <div class="patent-top">
              <span class="venue-tag ${p.status === "granted" ? "" : "is-preprint"}">${escapeHtml(statusText)}</span>
              <span class="patent-id">${escapeHtml(p.number)}</span>
            </div>
            <h3 class="patent-title">${escapeHtml(title)}</h3>
            <p class="patent-inventors">${formatAuthors(inventors)}</p>
            <p class="patent-date">${escapeHtml(p.appNumber)} · ${escapeHtml(date)}</p>
          </article>`;
      })
      .join("");

    return `
      <section class="section" id="patents">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.patents)}</h2>
          </div>
          <div class="patent-list">${items}</div>
        </div>
      </section>
    `;
  }

  function renderAwardsServiceSkills(t) {
    const awardsHtml = SITE_DATA.awards
      .map((a) => {
        const text = state.lang === "zh" ? a.zh : a.en;
        return `
          <li class="award-item">
            <span class="award-year">${escapeHtml(a.year)}</span>
            <span>${escapeHtml(text)}</span>
          </li>`;
      })
      .join("");

    const reviewerHtml = SITE_DATA.service.reviewer
      .map(
        (s) => `
        <li class="award-item">
          <span class="award-year">${escapeHtml(s.year)}</span>
          <span>${state.lang === "zh" ? s.zh : s.en}</span>
        </li>`
      )
      .join("");

    const teachingHtml = SITE_DATA.service.teaching
      .map(
        (s) => `
        <li class="award-item">
          <span class="award-year">${escapeHtml(
            state.lang === "zh" && s.yearZh ? s.yearZh : s.year
          )}</span>
          <span>${state.lang === "zh" ? s.zh : s.en}</span>
        </li>`
      )
      .join("");

    const skillsHtml = SITE_DATA.skills
      .map((group) => {
        const label = state.lang === "zh" ? group.groupZh : group.groupEn;
        const items =
          group.items || (state.lang === "zh" ? group.itemsZh : group.itemsEn);
        return `
          <div class="skill-row">
            <span class="skill-row-label">${escapeHtml(label)}</span>
            <span class="skill-row-items">${escapeHtml(items.join(" · "))}</span>
          </div>`;
      })
      .join("");

    return `
      <section class="section" id="awards">
        <div class="container">
          <div class="section-header">
            <h2 class="section-title">${escapeHtml(t.sections.awards)} &amp; ${escapeHtml(t.sections.service)}</h2>
          </div>

          <div class="two-col-grid">
            <div>
              <h3 class="sub-heading">${escapeHtml(t.sections.awards)}</h3>
              <ul class="award-list">${awardsHtml}</ul>
            </div>

            <div id="service">
              <h3 class="sub-heading">${escapeHtml(t.sections.service)}</h3>
              <div class="service-block">
                <div class="service-label">${escapeHtml(t.serviceGroups.reviewer)}</div>
                <ul class="award-list">${reviewerHtml}</ul>
              </div>
              <div class="service-block">
                <div class="service-label">${escapeHtml(t.serviceGroups.teaching)}</div>
                <ul class="award-list">${teachingHtml}</ul>
              </div>
            </div>
          </div>

          <div class="skills-block">
            <h3 class="sub-heading" style="margin-bottom: 6px;">${escapeHtml(t.sections.skills)}</h3>
            ${skillsHtml}
          </div>
        </div>
      </section>
    `;
  }

  function renderFooter(t) {
    const year = new Date().getFullYear();
    return `
      <footer class="site-footer">
        <div class="container footer-inner">
          <span>${escapeHtml(t.footer.copyright(year))}</span>
          <span>
            <a href="${SITE_DATA.meta.githubUrl}" target="_blank" rel="noopener">GitHub</a> ·
            <a href="${SITE_DATA.meta.scholarUrl}" target="_blank" rel="noopener">Google Scholar</a> ·
            <a href="${SITE_DATA.meta.cvUrl}" target="_blank" rel="noopener">CV</a>
          </span>
        </div>
      </footer>

      <button type="button" class="back-to-top" id="back-to-top" aria-label="${escapeHtml(t.footer.backToTop)}" title="${escapeHtml(t.footer.backToTop)}">
        ${ICONS.chevronUp}
      </button>

      <div class="modal-backdrop" id="video-modal" role="dialog" aria-modal="true" aria-labelledby="video-modal-title">
        <div class="modal-dialog">
          <div class="modal-header">
            <h3 class="modal-title" id="video-modal-title">Demo</h3>
            <button type="button" class="icon-btn" id="video-modal-close" aria-label="${escapeHtml(t.projectControls.closeModal)}">
              ${ICONS.close}
            </button>
          </div>
          <div class="modal-body">
            <video id="video-player" controls playsinline></video>
          </div>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
    `;
  }

  /* ==========================================================================
     Render & Event Binding
     ========================================================================== */
  function updateDocumentMeta(t) {
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.pageDesc);
  }

  function render() {
    const root = document.getElementById("app");
    if (!root) return;
    const t = SITE_DATA.ui[state.lang];
    updateDocumentMeta(t);

    root.innerHTML = [
      renderHeader(t),
      '<main class="page-sheet">',
      renderHero(t),
      renderAbout(t),
      renderNews(t),
      renderPublications(t),
      renderProjects(t),
      renderExperience(t),
      renderPatents(t),
      renderAwardsServiceSkills(t),
      "</main>",
      renderFooter(t),
    ].join("");

    bindEvents(t);
    setupScrollSpy();
    updateBackToTopVisibility();
  }

  function openVideoModal(url, title) {
    const modal = document.getElementById("video-modal");
    const titleEl = document.getElementById("video-modal-title");
    const video = document.getElementById("video-player");
    if (!modal || !video) return;
    titleEl.textContent = title;
    video.src = url;
    modal.classList.add("open");
    video.play().catch(() => {});
  }

  function closeVideoModal() {
    const modal = document.getElementById("video-modal");
    const video = document.getElementById("video-player");
    if (!modal || !video) return;
    video.pause();
    video.removeAttribute("src");
    video.load();
    modal.classList.remove("open");
  }

  function bindEvents(t) {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", toggleTheme);

    const langBtn = document.getElementById("lang-toggle");
    if (langBtn) {
      langBtn.addEventListener("click", (e) => {
        e.preventDefault();
        state.lang = state.lang === "en" ? "zh" : "en";
        state.mobileMenuOpen = false;
        const targetPath = state.lang === "zh" ? "zh.html" : "index.html";
        if (window.history && window.history.replaceState) {
          try {
            window.history.replaceState(null, "", targetPath + window.location.hash);
          } catch {
            // Ignore under file://
          }
        }
        render();
      });
    }

    const menuBtn = document.getElementById("mobile-menu-toggle");
    const drawer = document.getElementById("mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        drawer.classList.toggle("open", state.mobileMenuOpen);
        menuBtn.setAttribute("aria-expanded", String(state.mobileMenuOpen));
        menuBtn.innerHTML = state.mobileMenuOpen ? ICONS.close : ICONS.menu;
      });
      drawer.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
          state.mobileMenuOpen = false;
          drawer.classList.remove("open");
          menuBtn.setAttribute("aria-expanded", "false");
          menuBtn.innerHTML = ICONS.menu;
        });
      });
    }

    const emailBtn = document.getElementById("copy-email-btn");
    if (emailBtn) {
      emailBtn.addEventListener("click", () =>
        copyText(SITE_DATA.meta.email, t.emailCopied)
      );
    }

    const newsToggle = document.getElementById("news-toggle-btn");
    if (newsToggle) {
      newsToggle.addEventListener("click", () => {
        state.newsExpanded = !state.newsExpanded;
        render();
      });
    }

    document.querySelectorAll("[data-pub-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.pubFilter = btn.dataset.pubFilter;
        render();
      });
    });

    document.querySelectorAll("[data-bibtex-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bibtexToggle;
        state.openBibtexId = state.openBibtexId === id ? null : id;
        const box = document.getElementById(`bib-${id}`);
        document.querySelectorAll(".bibtex-box.open").forEach((el) => {
          if (el !== box) el.classList.remove("open");
        });
        if (box) box.classList.toggle("open", state.openBibtexId === id);
      });
    });

    document.querySelectorAll("[data-bibtex-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.bibtexCopy;
        const pub = SITE_DATA.publications.find((p) => p.id === id);
        if (pub) copyText(pub.bibtex, t.bibtexCopied);
      });
    });

    document.querySelectorAll("[data-project-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.projectFilter = btn.dataset.projectFilter;
        render();
      });
    });

    document.querySelectorAll("[data-video-url]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openVideoModal(btn.dataset.videoUrl, btn.dataset.videoTitle);
      });
    });

    const modal = document.getElementById("video-modal");
    const modalClose = document.getElementById("video-modal-close");
    if (modalClose) modalClose.addEventListener("click", closeVideoModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeVideoModal();
      });
    }

    const backBtn = document.getElementById("back-to-top");
    if (backBtn) {
      backBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  function setupScrollSpy() {
    if (scrollObserver) scrollObserver.disconnect();
    const sections = document.querySelectorAll("section[id]");
    if (!sections.length || !("IntersectionObserver" in window)) return;

    scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          document.querySelectorAll("[data-nav]").forEach((link) => {
            link.classList.toggle("active", link.dataset.nav === id);
          });
        });
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((s) => scrollObserver.observe(s));
  }

  function updateBackToTopVisibility() {
    const btn = document.getElementById("back-to-top");
    if (!btn) return;
    btn.classList.toggle("visible", window.scrollY > 480);
  }

  async function fetchScholarStats() {
    try {
      const res = await fetch(`meta/scholar.json?_=${Date.now()}`, {
        cache: "no-cache",
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || (!data.citations && !data.h_index && !data.i10_index)) return;
      state.scholarData = data;
      const pill = document.getElementById("scholar-pill");
      if (pill) {
        pill.innerHTML = SITE_DATA.ui[state.lang].pubControls.scholarLabel(data);
        pill.classList.add("visible");
      }
    } catch {
      // Gracefully skip
    }
  }

  function init() {
    initTheme();
    render();
    fetchScholarStats();

    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) {
        requestAnimationFrame(() => target.scrollIntoView());
      }
    }

    window.addEventListener("scroll", updateBackToTopVisibility, {
      passive: true,
    });
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeVideoModal();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
