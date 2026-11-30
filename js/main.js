// Interactive behavior: navigation drawer, scroll spy, contribution filters,
// certificate modal, copy email, theme switcher, and reduced-motion-safe reveals.

(function () {
  const data = window.PORTFOLIO_DATA;
  const render = window.PORTFOLIO_RENDER;

  if (data && render) {
    render.renderSkills(data.skillCategories);
    render.renderContributions(data.contributions);
    render.renderProjects(data.projects);
  }

  // --------------------------------------------------------------------------
  // Theme switcher (Dark-first default; persists explicit user choice only)
  // --------------------------------------------------------------------------
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const sunIcon = document.getElementById('icon-sun');
  const moonIcon = document.getElementById('icon-moon');

  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
      if (sunIcon) sunIcon.hidden = true;
      if (moonIcon) moonIcon.hidden = false;
      if (themeBtn) themeBtn.setAttribute('aria-label', 'Switch to dark theme');
    } else {
      root.removeAttribute('data-theme');
      if (sunIcon) sunIcon.hidden = false;
      if (moonIcon) moonIcon.hidden = true;
      if (themeBtn) themeBtn.setAttribute('aria-label', 'Switch to light theme');
    }
  }

  try {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') {
      applyTheme(savedTheme);
    }
  } catch (_) {
    // Ignore storage errors in restricted environments
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        localStorage.setItem('portfolio-theme', next);
      } catch (_) {}
    });
  }

  // --------------------------------------------------------------------------
  // Mobile Navigation
  // --------------------------------------------------------------------------
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  function closeMenu() {
    if (!menuBtn || !navLinks) return;
    navLinks.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.addEventListener('click', (e) => {
      if (e.target.closest('a')) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // --------------------------------------------------------------------------
  // Active section scroll spy
  // --------------------------------------------------------------------------
  const navAnchors = Array.from(document.querySelectorAll('#nav-links a'));
  const sectionEls = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sectionEls.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = '#' + entry.target.id;
          navAnchors.forEach((a) => {
            a.classList.toggle('active', a.getAttribute('href') === id);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sectionEls.forEach((sec) => spy.observe(sec));
  }

  // --------------------------------------------------------------------------
  // Contribution filter & search
  // --------------------------------------------------------------------------
  const filterBtns = Array.from(document.querySelectorAll('.filter-pill'));
  const searchInput = document.getElementById('contrib-search');
  const countLabel = document.getElementById('contrib-count');
  let activeCategory = 'all';
  let query = '';

  function updateContributionsView() {
    if (!data || !render) return;
    const filtered = data.contributions.filter((item) => {
      const catMatch = activeCategory === 'all' || item.category === activeCategory;
      if (!catMatch) return false;
      if (!query) return true;
      const haystack = `${item.taskId} ${item.name} ${item.prTitle} ${item.description} ${item.tags.join(' ')} #${item.prNumber}`.toLowerCase();
      return haystack.includes(query);
    });
    render.renderContributions(filtered);
    if (countLabel) {
      countLabel.textContent = `Showing ${filtered.length} of ${data.contributions.length} tasks`;
    }
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      updateContributionsView();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      query = e.target.value.trim().toLowerCase();
      updateContributionsView();
    });
  }

  // --------------------------------------------------------------------------
  // Certificate Preview Modal
  // --------------------------------------------------------------------------
  const certModal = document.getElementById('cert-modal');
  const certOpenBtns = document.querySelectorAll('[data-open-cert]');
  const certCloseBtn = document.getElementById('cert-modal-close');

  if (certModal) {
    certOpenBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (typeof certModal.showModal === 'function') {
          certModal.showModal();
        } else {
          window.open('./assets/hacktoberfest-2026-certificate.pdf', '_blank', 'noopener,noreferrer');
        }
      });
    });

    if (certCloseBtn) {
      certCloseBtn.addEventListener('click', () => certModal.close());
    }

    certModal.addEventListener('click', (e) => {
      if (e.target === certModal) certModal.close();
    });
  }

  // --------------------------------------------------------------------------
  // Copy Email
  // --------------------------------------------------------------------------
  const copyBtn = document.getElementById('copy-email');
  const copyStatus = document.getElementById('copy-status');
  const email = (data && data.profile && data.profile.email) || 'raianubhav30@gmail.com';

  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        copyStatus.textContent = `Copied ${email} to clipboard.`;
      } catch (_) {
        copyStatus.textContent = `Clipboard unavailable — please email ${email} directly.`;
      }
    });
  }

  // --------------------------------------------------------------------------
  // Scroll Reveal (respects prefers-reduced-motion)
  // --------------------------------------------------------------------------
  const reveals = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('visible'));
  }
})();
