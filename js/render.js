import { PROFILE, SKILLS, EXPERIENCE, PROJECT_FILTERS, PROJECTS, EDUCATION } from './data.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export function renderPortfolio() {
  // Hero status & copy
  const statusEl = document.getElementById('hero-status');
  statusEl.replaceChildren(el('i', 'dot'), document.createTextNode(PROFILE.status));
  document.getElementById('hero-role').textContent = PROFILE.role;
  document.getElementById('panel-location').textContent = PROFILE.location;

  const leadEl = document.getElementById('hero-lead');
  leadEl.replaceChildren(
    ...PROFILE.lead.map(part => (part.mark ? el('mark', '', part.mark) : document.createTextNode(part.text)))
  );

  // Hero stats
  const statsEl = document.getElementById('hero-stats');
  statsEl.replaceChildren(
    ...PROFILE.stats.map(s => {
      const box = el('div', 'stat glass');
      box.append(el('b', '', s.value), el('small', '', s.label));
      return box;
    })
  );

  // Hero focus panel
  const focusEl = document.getElementById('hero-focus');
  focusEl.replaceChildren(
    ...PROFILE.focusPoints.map(item => {
      const li = document.createElement('li');
      li.append(el('strong', '', `${item.title} `), document.createTextNode(item.detail));
      return li;
    })
  );

  // Skills (Clear top 3D dock on desktop + 2D logo badges on mobile)
  const skillsGrid = document.getElementById('skills-grid');
  skillsGrid.replaceChildren(
    ...SKILLS.map(group => {
      const card = el('article', 'card skill-card');

      const dock = el('div', 'skill-3d-dock');
      dock.append(el('span', 'tag', group.category));

      const anchors = el('div', 'logo-anchors');
      (group.logos || []).forEach(logo => {
        const slot = el('div', 'logo-anchor');
        slot.dataset.logoId = logo.id;
        slot.title = logo.name;

        const mobileBadge = el('div', 'mobile-logo-badge');
        mobileBadge.style.setProperty('--logo-accent', logo.accent);

        const img = document.createElement('img');
        img.src = logo.src;
        img.alt = `${logo.name} logo`;
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          img.remove();
          mobileBadge.append(el('span', 'logo-fallback-abbr', logo.abbr));
        });

        mobileBadge.append(img);
        slot.append(mobileBadge, el('span', 'mobile-logo-name', logo.name));
        anchors.append(slot);
      });

      dock.append(anchors);

      const body = el('div', 'skill-body');
      const chips = el('div', 'chips');
      group.items.forEach(skill => chips.append(el('span', 'chip', skill)));
      body.append(chips);

      card.append(dock, body);
      return card;
    })
  );

  // Experience
  const workTimeline = document.getElementById('work-timeline');
  workTimeline.replaceChildren(
    ...EXPERIENCE.map(job => {
      const card = el('article', 'card glass');
      const head = el('div', 'role-head');
      head.append(el('h3', '', job.role), el('span', 'when', job.period));
      const org = el('p', 'org-line', job.org);
      const ul = document.createElement('ul');
      job.bullets.forEach(b => ul.append(el('li', '', b)));
      card.append(head, org, ul);
      return card;
    })
  );

  // Project filter tabs with counts
  const tabsEl = document.getElementById('project-tabs');
  tabsEl.replaceChildren(
    ...PROJECT_FILTERS.map((f, idx) => {
      const count = f.id === 'all'
        ? PROJECTS.length
        : PROJECTS.filter(p => p.categories.includes(f.id)).length;
      const btn = el('button', 'tab', `${f.label} (${count})`);
      btn.type = 'button';
      btn.dataset.filter = f.id;
      btn.setAttribute('aria-pressed', String(idx === 0));
      return btn;
    })
  );

  // Projects
  const projectsGrid = document.getElementById('projects-grid');
  projectsGrid.replaceChildren(
    ...PROJECTS.map(proj => {
      const card = el('article', 'card glass');
      card.dataset.categories = proj.categories.join(' ');

      const top = el('div', 'card-top');
      top.append(el('span', 'tag', proj.tag));
      if (proj.org) top.append(el('span', 'org-badge', proj.org));

      const title = el('h3', '', proj.title);
      const summary = el('p', '', proj.summary);

      const ul = document.createElement('ul');
      proj.bullets.forEach(b => ul.append(el('li', '', b)));

      const techRow = el('div', 'tech-row');
      proj.stack.forEach(tech => techRow.append(el('span', 'tech-pill', tech)));

      card.append(top, title, summary, ul, techRow);
      return card;
    })
  );

  // Education
  const eduGrid = document.getElementById('edu-grid');
  eduGrid.replaceChildren(
    ...EDUCATION.map(edu => {
      const card = el('article', 'card glass');
      const head = el('div', 'role-head');
      head.append(el('h3', '', edu.degree), el('span', 'when', edu.period));
      const school = el('p', 'org-line', edu.school);
      const gpa = el('p', '');
      gpa.append(el('mark', '', edu.gpa));
      card.append(head, school, gpa);
      return card;
    })
  );
}