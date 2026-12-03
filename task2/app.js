(() => {
  'use strict';

  const DATA_URL = 'data/internships.json';
  const els = {
    form: document.getElementById('filters'),
    search: document.getElementById('search'),
    domain: document.getElementById('domain'),
    mode: document.getElementById('mode'),
    list: document.getElementById('list'),
    message: document.getElementById('message'),
    status: document.getElementById('status'),
    results: document.getElementById('results'),
  };
  let internships = [];

  // Build DOM safely with textContent (no innerHTML with data).
  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function createCard(item) {
    const li = el('li');
    const card = el('article', 'card');
    card.setAttribute('aria-labelledby', `title-${item.id}`);

    const h3 = el('h3', null, item.title);
    h3.id = `title-${item.id}`;
    card.append(h3, el('p', 'card__domain', item.domain));

    const meta = el('ul', 'meta');
    meta.setAttribute('aria-label', 'Details');
    meta.append(
      Object.assign(el('li', 'badge badge--mode', item.mode)),
      Object.assign(el('li', 'badge', item.location))
    );
    card.append(meta);

    const skills = el('ul', 'skills');
    skills.setAttribute('aria-label', 'Skills');
    item.skills.forEach(s => skills.append(el('li', null, s)));
    card.append(skills);

    const footer = el('div', 'card__footer');
    const n = item.openings;
    footer.append(el('span', 'openings', `${n} ${n === 1 ? 'opening' : 'openings'}`));
    const btn = el('button', 'btn', 'Apply');
    btn.type = 'button';
    btn.setAttribute('aria-label', `Apply for ${item.title}`);
    btn.addEventListener('click', () => {
      els.status.textContent = `Application started for ${item.title}. (Demo only.)`;
    });
    footer.append(btn);
    card.append(footer);

    li.append(card);
    return li;
  }

  function showMessage(type, title, body, actionLabel, action) {
    els.message.hidden = false;
    els.message.dataset.type = type;
    els.message.replaceChildren(el('h3', null, title), el('p', null, body));
    if (actionLabel) {
      const b = el('button', 'btn', actionLabel);
      b.type = 'button';
      b.addEventListener('click', action);
      els.message.append(b);
    }
  }

  function hideMessage() {
    els.message.hidden = true;
    els.message.replaceChildren();
  }

  function render(items) {
    els.list.replaceChildren(...items.map(createCard));
    if (items.length === 0) {
      showMessage('empty', 'No internships found',
        'Try a different keyword or clear the filters.', 'Clear filters', resetFilters);
      els.status.textContent = 'No internships match your filters.';
    } else {
      hideMessage();
      els.status.textContent = `Showing ${items.length} of ${internships.length} internships.`;
    }
  }

  function applyFilters() {
    const q = els.search.value.trim().toLowerCase();
    const domain = els.domain.value;
    const mode = els.mode.value;
    const filtered = internships.filter(i => {
      if (domain && i.domain !== domain) return false;
      if (mode && i.mode !== mode) return false;
      if (!q) return true;
      return [i.title, i.domain, i.location, ...i.skills].join(' ').toLowerCase().includes(q);
    });
    render(filtered);
  }

  function resetFilters() {
    els.form.reset();
    applyFilters();
    els.search.focus();
  }

  function fillSelect(select, values) {
    [...new Set(values)].sort().forEach(v => {
      const o = document.createElement('option');
      o.value = v; o.textContent = v;
      select.append(o);
    });
  }

  function isValid(r) {
    return r && typeof r.id === 'string' && typeof r.title === 'string' && Array.isArray(r.skills)
      && typeof r.domain === 'string' && typeof r.mode === 'string'
      && typeof r.location === 'string' && Number.isFinite(r.openings);
  }

  async function load() {
    els.status.textContent = 'Loading internships…';
    try {
      const res = await fetch(DATA_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json();
      internships = (json.internships || []).filter(isValid);
      fillSelect(els.domain, internships.map(i => i.domain));
      fillSelect(els.mode, internships.map(i => i.mode));
      applyFilters();
    } catch (err) {
      console.error(err);
      els.list.replaceChildren();
      els.status.textContent = 'Could not load internships.';
      showMessage('error', 'Something went wrong',
        'We could not load the internship data. Check your connection and try again.',
        'Retry', load);
    }
  }

  els.form.addEventListener('submit', e => { e.preventDefault(); applyFilters(); });
  els.search.addEventListener('input', applyFilters);
  els.domain.addEventListener('change', applyFilters);
  els.mode.addEventListener('change', applyFilters);
  els.form.addEventListener('reset', () => setTimeout(applyFilters));

  load();
})();
