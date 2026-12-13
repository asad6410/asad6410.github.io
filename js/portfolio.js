/* Portfolio grid, category filter and lightbox. Data comes from window.portfolioProjects (js/data.js). */
window.initPortfolio = () => {
  const P = window.portfolioProjects || [], Z = window.IMG_SIZES || {}, B = 'assets/portfolio/';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const grid = document.getElementById('grid'), flt = document.getElementById('flt'), count = document.getElementById('count');
  const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
  // categories: order from SITE.categories, then any new ones found in projects
  const cats = [...new Set([...(window.SITE.categories || []), ...P.map(p => p.category)])].filter(c => P.some(p => p.category === c));
  let active = 'All', list = P, slides = [], cur = 0, opener = null;

  flt.innerHTML = ['All', ...cats].map(c => `<button type="button" data-c="${esc(c)}" aria-pressed="${c === 'All'}">${c === 'All' ? 'All Categories' : esc(c)}</button>`).join('');

  const card = (p, i) => {
    const z = Z[p.image], alt = `${p.title}${p.type ? ' — ' + p.type : ''}`;
    return `<figure class="pc"><button class="ph" data-i="${i}" aria-label="View ${esc(alt)}"${z ? ` style="aspect-ratio:${z[0]}/${z[1]}"` : ''}>
      <img src="${B}thumbs/${esc(p.image)}" alt="${esc(alt)}"${z ? ` width="${z[0]}" height="${z[1]}"` : ''} loading="${i < 6 ? 'eager' : 'lazy'}" decoding="async">
      ${p.gallery ? `<i class="more">+${p.gallery.length}</i>` : ''}</button>
      <figcaption class="cap"><b>${esc(p.title)}</b><small>${esc(p.type || p.category)}</small></figcaption></figure>`;
  };
  const render = () => {
    list = active === 'All' ? P : P.filter(p => p.category === active);
    grid.innerHTML = list.map(card).join('');
    count.textContent = `${list.length} project${list.length === 1 ? '' : 's'}${active === 'All' ? '' : ' in ' + active}`;
    slides = [];
    list.forEach((p, pi) => [p.image, ...(p.gallery || [])].forEach((src, k, a) => slides.push({ p, src, k, n: a.length, pi })));
  };
  render();

  flt.onclick = e => {
    const b = e.target.closest('button'); if (!b || b.dataset.c === active) return;
    active = b.dataset.c; flt.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
    if (reduce) return render();
    grid.classList.add('sw'); setTimeout(() => { render(); grid.classList.remove('sw'); }, 170);
  };

  // lightbox
  const lb = document.createElement('div');
  lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Image preview');
  lb.innerHTML = '<button class="x" aria-label="Close">✕</button><button class="pv" aria-label="Previous image">←</button><button class="nx" aria-label="Next image">→</button><div class="lb-st"><img alt=""></div><div class="lb-bar"><span></span><small></small></div>';
  document.body.appendChild(lb);
  const img = lb.querySelector('img'), bar = lb.querySelector('.lb-bar span'), ctr = lb.querySelector('small'), btns = [...lb.querySelectorAll('button')];
  const show = i => {
    cur = (i + slides.length) % slides.length; const s = slides[cur], z = Z[s.src];
    img.classList.add('ld');
    const done = () => img.classList.remove('ld');
    img.onload = done; img.onerror = done;
    img.src = B + s.src; img.alt = `${s.p.title}${s.p.type ? ' — ' + s.p.type : ''}`;
    if (z) { img.width = z[0]; img.height = z[1]; }
    bar.textContent = `${s.p.title}${s.p.type ? ' · ' + s.p.type : ''}${s.n > 1 ? ` (${s.k + 1}/${s.n})` : ''}`;
    ctr.textContent = `${cur + 1} / ${slides.length}`;
    const nx = slides[(cur + 1) % slides.length]; if (nx) new Image().src = B + nx.src;
  };
  const open = pi => { show(slides.findIndex(s => s.pi === pi)); lb.classList.add('open'); document.body.style.overflow = 'hidden'; btns[0].focus(); };
  const close = () => { lb.classList.remove('open'); document.body.style.overflow = ''; opener && opener.focus(); };
  grid.onclick = e => { const b = e.target.closest('.ph'); if (b) { opener = b; open(+b.dataset.i); } };
  lb.querySelector('.x').onclick = close;
  lb.querySelector('.pv').onclick = () => show(cur - 1);
  lb.querySelector('.nx').onclick = () => show(cur + 1);
  lb.onclick = e => { if (e.target === lb || e.target.classList.contains('lb-st')) close(); };
  addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1);
    else if (e.key === 'Tab') { const f = btns.indexOf(document.activeElement); e.preventDefault(); btns[(f + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus(); }
  });
  let sx = 0; lb.addEventListener('touchstart', e => sx = e.touches[0].clientX, { passive: true });
  lb.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - sx; if (Math.abs(d) > 50) show(cur + (d < 0 ? 1 : -1)); }, { passive: true });
};
