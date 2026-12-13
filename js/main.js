/* Page rendering. Each entry in SECTIONS is one block of the page; add an entry to add a section.
   nav: label shown in the menu (omit for no menu link). */
(() => {
  const S = window.SITE, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const head = (n, k, t, extra = '') => `<header class="sh r"><p class="kick">${n} — ${k}</p><h2>${t}</h2>${extra}</header>`;
  const [first, ...rest] = S.name.split(' ');

  const SECTIONS = [
    { id: 'home', render: () => `<section id="home" class="hero"><div class="wrap hero-g">
      <div><p class="eyebrow r">${esc(S.eyebrow)}</p>
      <h1 class="r">${esc(first)} <em>${esc(rest.join(' '))}</em></h1>
      <p class="role r">${esc(S.title)}</p><p class="lede r">${esc(S.lede)}</p>
      <div class="cta r"><a class="btn" href="#portfolio">Explore my work <span aria-hidden="true">→</span></a><a class="btn ghost" href="#contact">Get in touch</a></div>
      <ul class="meta r"><li><a href="mailto:${S.email}">${esc(S.email)}</a></li><li>${esc(S.location)}</li></ul></div>
      <div class="hero-p r"><span class="disc"></span><img src="${S.photo}" width="${S.photoSize[0]}" height="${S.photoSize[1]}" alt="Portrait of ${esc(S.name)}" fetchpriority="high"></div></div></section>` },

    { id: 'about', nav: 'About', render: () => `<section id="about" class="sec"><div class="wrap">${head('01', 'About', 'A designer who <em>connects the dots.</em>')}
      <div class="about-g"><figure class="sig r"><img src="${S.signature}" width="${S.signatureSize[0]}" height="${S.signatureSize[1]}" loading="lazy" alt="${esc(S.name)} — signature"></figure>
      <div class="r"><p class="big">${esc(S.about)}</p><ul class="tags">${S.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
      <a class="btn" href="${S.meetUrl}" target="_blank" rel="noopener">Meet me <span aria-hidden="true">▶</span></a></div></div></div></section>` },

    { id: 'services', nav: 'Services', render: () => `<section id="services" class="sec"><div class="wrap">${head('02', 'Services', 'What I <em>do</em>')}
      <ul class="svc">${S.services.map((s, i) => `<li class="r"><span class="n">0${i + 1}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join('')}</ul></div></section>` },

    { id: 'portfolio', nav: 'Portfolio', render: () => `<section id="portfolio" class="sec"><div class="wrap">
      <div class="pf-top"><header class="sh r"><p class="kick">03 — Portfolio</p><h2>Recent <em>Portfolio</em></h2></header><div class="flt r" id="flt" role="group" aria-label="Filter by category"></div></div>
      <p class="count" id="count" aria-live="polite"></p><div class="grid" id="grid"></div></div></section>` },

    { id: 'skills', render: () => `<section id="skills" class="sec"><div class="wrap"><div class="sk">
      <div class="r"><h3>Technical Skills</h3><ul class="tk">${S.skills.technical.map(([n, v]) => `<li><span>${esc(n)}</span><i class="l"></i><b>${v}<small>%</small></b></li>`).join('')}</ul></div>
      <div class="r"><h3>Professional Skills</h3><ul class="ps">${S.skills.professional.map((n, i) => `<li><small>0${i + 1}</small>${esc(n)}</li>`).join('')}</ul></div></div></div></section>` },

    { id: 'experience', nav: 'Experience', render: () => {
      const it = x => `<div class="it r"><p class="w">${esc(x.when)}</p><h4>${esc(x.what)}</h4><p class="o">${esc(x.where)}</p>${x.text ? `<p>${esc(x.text)}</p>` : `<ul>${x.list.map(l => `<li>${esc(l)}</li>`).join('')}</ul>`}</div>`;
      return `<section id="experience" class="sec"><div class="wrap">${head('04', 'Experience', 'Education <em>&amp; work</em>')}
      <div class="ex"><div><h3>Work Experience</h3>${S.work.map(it).join('')}</div><div><h3>Education</h3>${S.education.map(it).join('')}</div></div></div></section>`;
    } },

    { id: 'testimonials', nav: 'Testimonials', render: () => `<section id="testimonials" class="sec"><div class="wrap">${head('05', 'Client Reviews', 'Kind <em>words</em>', `<p class="rv-note">${esc(S.reviewsNote)}</p>`)}
      <div class="rv">${S.reviews.map(r => `<article class="rc r"><blockquote>${esc(r.quote)}</blockquote><footer><img src="${r.photo}" width="52" height="52" loading="lazy" alt="${esc(r.name)}"><div><b>${esc(r.name)}</b><span>${esc(r.role)}</span></div></footer></article>`).join('')}</div></div></section>` },

    { id: 'contact', nav: 'Contact', render: () => `<section id="contact" class="sec ct"><div class="wrap"><header class="sh r"><p class="kick">06 — Contact</p><h2>Let’s make something <em>worth remembering.</em></h2></header>
      <a class="mail r" href="mailto:${S.email}">${esc(S.email)}<span aria-hidden="true">↗</span></a>
      <div class="cg r"><div><h3>Phone</h3>${S.phones.map(p => `<a href="tel:${p.tel}">${esc(p.label)}</a>`).join('')}</div><div><h3>Email</h3><a href="mailto:${S.email}">${esc(S.email)}</a></div><div><h3>Address</h3><address>${esc(S.location)}</address></div></div>
      <footer class="ft"><span>© ${new Date().getFullYear()} ${esc(S.name)}</span><ul>${S.social.map(s => `<li><a href="${s.url}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul></footer></div></section>` }
  ];

  document.getElementById('main').innerHTML = SECTIONS.map(s => s.render()).join('');
  const nav = document.getElementById('nav');
  nav.innerHTML = SECTIONS.filter(s => s.nav).map(s => `<a href="#${s.id}">${s.nav}</a>`).join('');
  window.initPortfolio && window.initPortfolio();

  // header state + mobile menu
  const hd = document.getElementById('hd'), bg = document.getElementById('burger');
  const onScroll = () => hd.classList.toggle('sc', scrollY > 24); onScroll(); addEventListener('scroll', onScroll, { passive: true });
  const toggle = o => { nav.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); };
  bg.onclick = () => toggle(!nav.classList.contains('open'));
  nav.onclick = e => e.target.closest('a') && toggle(false);
  addEventListener('keydown', e => e.key === 'Escape' && toggle(false));

  // reveal + active link
  const links = [...nav.querySelectorAll('a')];
  if ('IntersectionObserver' in window) {
    const ro = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add('in'), ro.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
    document.querySelectorAll('.r').forEach(el => ro.observe(el));
    const so = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id))), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main > section').forEach(s => so.observe(s));
  } else document.querySelectorAll('.r').forEach(el => el.classList.add('in'));
})();
