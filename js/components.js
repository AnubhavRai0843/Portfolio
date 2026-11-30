// Reusable UI component renderers for the portfolio.

(function () {
  const ICONS = {
    code: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    layout: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
    git: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M13 6h3a2 2 0 0 1 2 2v7"/><line x1="6" y1="9" x2="6" y2="21"/></svg>',
    sparkles: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>',
    external: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M7 7h10v10"/></svg>',
    info: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderSkills(categories) {
    const host = document.getElementById('skills-grid');
    if (!host) return;
    host.innerHTML = categories
      .map(
        (cat) => `
      <article class="card">
        <div class="skill-cat-head">
          <h3 class="skill-cat-title">${ICONS[cat.icon] || ICONS.code}${escapeHtml(cat.title)}</h3>
          <span class="badge">${cat.items.length} ${cat.items.length === 1 ? 'skill' : 'skills'}</span>
        </div>
        <div class="skill-items">
          ${cat.items
            .map(
              (item) => `
            <div class="skill-item">
              <div class="skill-item-top">
                <span class="skill-name">${escapeHtml(item.name)}</span>
                <span class="skill-level">${escapeHtml(item.level)}</span>
              </div>
              <p class="skill-desc">${escapeHtml(item.description)}</p>
              <div class="evidence-links">
                ${item.evidence
                  .map(
                    (ev) =>
                      `<a class="evidence-link" href="${escapeHtml(ev.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(ev.label)} ${ICONS.external}</a>`
                  )
                  .join('')}
              </div>
            </div>`
            )
            .join('')}
        </div>
      </article>`
      )
      .join('');
  }

  function renderContributionCard(item) {
    return `
      <article class="card contrib-card" data-category="${escapeHtml(item.category)}">
        <div class="contrib-top">
          <span class="task-id">${escapeHtml(item.taskId)} · PR #${item.prNumber}</span>
          <span class="badge badge-open" title="Verified live via GitHub API on 30 Nov 2026"><span class="dot-pulse" aria-hidden="true"></span>${escapeHtml(item.status)}</span>
        </div>
        <h3>${escapeHtml(item.name)}</h3>
        <p class="pr-title">${escapeHtml(item.prTitle)}</p>
        <p class="contrib-desc">${escapeHtml(item.description)}</p>
        <div class="chips">
          ${item.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join('')}
        </div>
        <div class="contrib-foot">
          <a class="pr-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            View PR #${item.prNumber} ${ICONS.external}
          </a>
        </div>
      </article>`;
  }

  function renderContributions(items) {
    const host = document.getElementById('contrib-grid');
    const empty = document.getElementById('contrib-empty');
    if (!host) return;
    if (!items.length) {
      host.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    host.innerHTML = items.map(renderContributionCard).join('');
  }

  function renderProjectCard(project) {
    return `
      <article class="card project-card">
        <div class="project-head">
          <div>
            <span class="task-id">${escapeHtml(project.id)}</span>
            <h3 class="project-title">${escapeHtml(project.title)}</h3>
            <p class="project-subtitle">${escapeHtml(project.subtitle)}</p>
          </div>
        </div>
        <p style="margin:0;color:var(--text-secondary);font-size:.95rem">${escapeHtml(project.overview)}</p>
        <div class="callout">
          ${ICONS.info}
          <div>${escapeHtml(project.accuracyNote)}</div>
        </div>
        <dl class="project-dl">
          <div>
            <dt>Problem Statement</dt>
            <dd>${escapeHtml(project.problem)}</dd>
          </div>
          <div>
            <dt>Solution</dt>
            <dd>${escapeHtml(project.solution)}</dd>
          </div>
          <div>
            <dt>Technical Architecture</dt>
            <dd>${escapeHtml(project.architecture)}</dd>
          </div>
          <div>
            <dt>My Role &amp; Contribution</dt>
            <dd>${escapeHtml(project.contribution)}${project.attributionNote ? ' ' + escapeHtml(project.attributionNote) : ''}</dd>
          </div>
        </dl>
        <div>
          <div class="task-id" style="margin-bottom:8px">Key Concepts &amp; Features</div>
          <div class="feature-grid">
            ${project.features
              .map(
                (f) => `
              <div class="feature-box">
                <strong>${escapeHtml(f.title)}</strong>
                <span>${escapeHtml(f.detail)}</span>
              </div>`
              )
              .join('')}
          </div>
        </div>
        <div class="chips">
          ${project.stack.map((tech) => `<span class="chip">${escapeHtml(tech)}</span>`).join('')}
        </div>
        <div class="project-actions">
          ${project.links
            .map((lnk) => {
              const isExternal = /^https?:\/\//.test(lnk.url);
              const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
              const cls = lnk.primary ? 'btn btn-primary btn-sm' : 'btn btn-sm';
              return `<a class="${cls}" href="${escapeHtml(lnk.url)}"${attrs}>${escapeHtml(lnk.label)} ${ICONS.external}</a>`;
            })
            .join('')}
        </div>
      </article>`;
  }

  function renderProjects(projects) {
    const host = document.getElementById('projects-grid');
    if (!host) return;
    host.innerHTML = projects.map(renderProjectCard).join('');
  }

  window.PORTFOLIO_RENDER = {
    renderSkills,
    renderContributions,
    renderProjects,
  };
})();
