(function () {
  const site = window.SITE || {};
  const page = document.body.dataset.page || "";

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function statusLabel(value) {
    return escapeHtml(value || "暂存");
  }

  function linkAttrs(url) {
    if (!url) return "";
    const safeUrl = escapeHtml(url);
    const external = /^https?:\/\//i.test(url);
    return ` href="${safeUrl}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}`;
  }

  function outputCard(item) {
    const isLinked = Boolean(item.href);
    const tag = isLinked ? "a" : "article";
    const href = isLinked ? linkAttrs(item.href) : "";
    const action = isLinked
      ? `<span class="text-link card-open">${escapeHtml(item.action || "打开")}</span>`
      : `<span class="text-link pending">${statusLabel(item.status)}</span>`;

    return `
      <${tag} class="output-card reveal${isLinked ? " interactive-card" : ""}"${href} data-category="${escapeHtml(item.category)}">
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.value)}</p>
        ${action}
      </${tag}>
    `;
  }

  function projectCard(project) {
    const isLinked = Boolean(project.link);
    const tag = isLinked ? "a" : "article";
    const href = isLinked ? linkAttrs(project.link) : "";
    const action = isLinked
      ? `<span class="text-link card-open">${escapeHtml(project.action || "打开")}</span>`
      : `<span class="text-link pending">${statusLabel(project.status)}</span>`;

    return `
      <${tag} class="project-card reveal${isLinked ? " interactive-card" : ""}"${href}>
        <h3>${escapeHtml(project.name)}</h3>
        <p>${escapeHtml(project.summary)}</p>
        ${action}
      </${tag}>
    `;
  }

  function initNav() {
    const header = document.querySelector(".site-header");
    const toggle = document.querySelector(".nav-toggle");
    const menu = document.querySelector(".site-nav");

    if (header) {
      const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 24);
      syncHeader();
      window.addEventListener("scroll", syncHeader, { passive: true });
    }

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      menu.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          menu.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    document.querySelectorAll(".site-nav a").forEach((link) => {
      const href = link.getAttribute("href") || "";
      const isHome = page === "home" && href === "index.html";
      const isMatch = page && href.includes(`${page}.html`);
      if (isHome || isMatch) link.classList.add("is-active");
    });
  }

  function renderHome() {
    const stats = document.querySelector("[data-render='stats']");
    const capabilities = document.querySelector("[data-render='capabilities']");

    if (stats) {
      stats.innerHTML = site.homeStats.map((item) => `
        <div class="stat-item reveal">
          <strong>${escapeHtml(item.value)}</strong>
          <span>${escapeHtml(item.label)}</span>
        </div>
      `).join("");
    }

    if (capabilities) {
      capabilities.innerHTML = site.homeNotes.map((item) => `
        <a class="capability-card reveal interactive-card" href="${escapeHtml(item.href || "collection.html")}">
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.summary)}</p>
        </a>
      `).join("");
    }
  }

  function renderCollection() {
    const projects = document.querySelector("[data-render='collection-projects']");

    if (projects) {
      projects.innerHTML = site.projects.map((item) => projectCard(item)).join("");
    }

    site.outputCategories.forEach((category) => {
      const list = document.querySelector(`[data-render='collection-${category.id}']`);
      if (!list) return;

      list.innerHTML = site.outputs
        .filter((item) => item.category === category.id)
        .map(outputCard)
        .join("");
    });
  }

  function renderContact() {
    const email = document.querySelector("[data-render='email']");
    if (email) email.textContent = site.person.email;
  }

  function initCopyEmail() {
    document.querySelectorAll("[data-copy-email]").forEach((button) => {
      button.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(site.person.email);
          button.textContent = "已复制";
        } catch (error) {
          window.location.href = `mailto:${site.person.email}`;
        }
      });
    });
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || !items.length) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach((item) => observer.observe(item));
  }

  function initYear() {
    document.querySelectorAll("[data-year]").forEach((item) => {
      item.textContent = new Date().getFullYear();
    });
  }

  function init() {
    initNav();
    renderHome();
    renderCollection();
    renderContact();
    initCopyEmail();
    initYear();
    initReveal();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
