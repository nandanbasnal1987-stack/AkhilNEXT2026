
window.__ext = ({ reduce, onScroll, esc }) => {
  /* ---- Ask Akhil AI: answers from the product guide on this page ---- */
  const KB = [
    { k: /(hospital|hmis|his\b|ipd|bed|ward|admission|discharge|pharmacy|mis\b|nabh)/i, a: 'For a hospital, start with Miracle HIS: OPD, IPD, billing, pharmacy, stores and MIS on one patient record. If you would rather not run your own servers, the same system is available as Miracle on Cloud.', l: ['Explore Miracle HIS', '/products/miracle-his'] },
    { k: /(cloud|server|hosting|saas|subscription|go live|quick)/i, a: 'Miracle on Cloud is our cloud hospital management system for hospitals that want to go live quickly without running their own servers.', l: ['Explore Miracle on Cloud', '/Moc/'] },
    { k: /(clinic|emr|ehr|opd|prescription|doctor|consult|template|ophthal|eye)/i, a: 'Clinics and OPDs use Augastam EMR for smart templates, dynamic reports and one patient journey, and Augastam Clinical for point-of-care decision support.', l: ['Explore Augastam EMR', '/Augastam/'] },
    { k: /(lab|lis\b|sample|analy[sz]er|pathology|blood|test result)/i, a: 'Miracle LIS runs the lab from sample collection to signed report, with analyser interfaces and home-collection tracking.', l: ['See Miracle LIS', '/contact/'] },
    { k: /(radiolog|ris\b|pacs|dicom|scan|x-?ray|mri|ct\b|ultrasound|usg|pcpndt|form f)/i, a: 'Miracle RIS takes every scan from order to signed report: modality scheduling, DICOM worklists, structured reporting and PCPNDT Form F, connected to your PACS.', l: ['See Miracle RIS', '/products/miracle-ris'] },
    { k: /(app|mobile|phone|android|ios|patient app|cxo|phlebotom)/i, a: 'We have four mobile apps on the same record: the Patient app, Doctor app, CXO app for leadership and the Phlebotomy app for home collection.', l: ['See the apps', '/products/patient-app'] },
    { k: /augnity/i, a: 'Augnity AI is our AI suite: Ambient AI, Scribe, OCR and Visit Summary. It is built into Augastam EMR and Miracle HIS, and it can be integrated with the HIS or EMR you already use.', l: ['See the Augnity AI suite', '#augastam-ai'] },
    { k: /(\bai\b|artificial|scribe|voice|dictat|automat)/i, a: 'Akhil AI is built into our products. It drafts notes and reports, checks lab results and flags risks, and a qualified person always makes the final call.', l: ['Read about Akhil AI', '#ai'] },
    { k: /(abdm|abha|hl7|fhir|integrat|connect|interface)/i, a: 'Akhil products share one patient record and connect to analysers, scanners and PACS through HL7 and DICOM. Our team can walk you through ABDM and other integrations in a demo.', l: ['Ask our team about integrations', '/contact/'] },
    { k: /(price|pricing|cost|quote|demo|trial|contact|call|sales)/i, a: 'Pricing depends on your departments, users and deployment. The quickest way is a demo with our team, set up around your hospital.', l: ['Book a demo', '/contact/'] }
  ];
  const panel = document.getElementById('ask-panel'), log = document.getElementById('ask-log'), dock = document.getElementById('ask-dock');
  const forms = [...document.querySelectorAll('form.ask')];
  function open() { panel.hidden = false; requestAnimationFrame(() => panel.classList.add('on')); document.getElementById('ask-in-p').focus(); }
  function close() { panel.classList.remove('on'); setTimeout(() => { panel.hidden = true; }, reduce ? 0 : 250); }
  function bubble(cls, html) { const d = document.createElement('div'); d.className = 'msg ' + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function answer(q) {
    q = q.trim(); if (!q) return;
    if (panel.hidden) open();
    bubble('me', esc(q));
    const t = bubble('bot typing', '<i></i><i></i><i></i>');
    const hit = KB.find((e) => e.k.test(q));
    setTimeout(() => {
      t.classList.remove('typing');
      t.innerHTML = hit ? `${esc(hit.a)}<a href="${hit.l[1]}">${esc(hit.l[0])} →</a>` : 'I can answer questions about Akhil products: hospital, clinic, lab and radiology software, mobile apps and Akhil AI. For anything else, our team is happy to help.<a href="/contact/">Talk to an expert →</a>';
      log.scrollTop = log.scrollHeight;
    }, reduce ? 0 : 650);
  }
  forms.forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); const i = f.querySelector('input'); answer(i.value); i.value = ''; }));
  document.querySelectorAll('[data-q]').forEach((b) => b.addEventListener('click', () => answer(b.dataset.q)));
  dock.addEventListener('click', (e) => { if (e.target.closest('input,button[type=submit]')) return; open(); });
  dock.querySelector('input').addEventListener('focus', open);
  document.getElementById('ask-x').addEventListener('click', close);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !panel.hidden) close(); });
  /* the dock appears once the hero is behind you, and steps aside at the footer */
  const hero = document.getElementById('hero'), foot = document.querySelector('.foot');
  let pastHero = false, atFoot = false;
  const sync = () => dock.classList.toggle('show', pastHero && !atFoot);
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting; sync(); }, { threshold: 0.05 }).observe(hero);
  new IntersectionObserver(([e]) => { atFoot = e.isIntersecting; sync(); }).observe(foot);

  /* ---- people photos drift gently with the scroll ---- */
  const par = [...document.querySelectorAll('[data-par]')];
  if (!reduce && par.length) {
    const paint = () => par.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const k = ((r.top + r.height / 2) / innerHeight - 0.5); el.style.transform = `translate3d(0, ${(k * -parseFloat(el.dataset.par)).toFixed(1)}px, 0) scale(1.12)`; });
    onScroll(paint); paint();
  }

  /* ---- product screens: tabs swap the screenshot ---- */
  const st = [...document.querySelectorAll('.scr-tabs button')], sv = [...document.querySelectorAll('.scr-v')];
  st.forEach((b, i) => b.addEventListener('click', () => { st.forEach((x, j) => x.setAttribute('aria-selected', j === i)); sv.forEach((v, j) => v.classList.toggle('on', j === i)); }));
};

window.__ext2 = ({ reduce, onScroll }) => {
  /* ---- hero: the last words type themselves, like eka.care ---- */
  const tw = document.getElementById('tw');
  if (tw) {
    const words = tw.dataset.words.split('|');
    if (!reduce) {
      let w = 0, n = words[0].length, del = false;
      const tick = () => {
        const word = words[w];
        if (!del) { n++; tw.textContent = word.slice(0, n); if (n >= word.length) { del = true; return setTimeout(tick, 1900); } return setTimeout(tick, 70); }
        n--; tw.textContent = word.slice(0, Math.max(0, n));
        if (n <= 0) { del = false; w = (w + 1) % words.length; return setTimeout(tick, 280); }
        setTimeout(tick, 34);
      };
      setTimeout(() => { del = true; tick(); }, 2600);
    }
  }

  /* ---- header turns into a floating bar once you scroll ---- */
  const bar = document.getElementById('hdr');
  const fl = () => bar.classList.toggle('float', scrollY > 60);
  onScroll(fl); fl();

  /* ---- section headings: words sharpen into place, one after another ---- */
  const heads = [...document.querySelectorAll('.sec-head h2, .dx-head h2, .film-head h2')];
  heads.forEach((h) => {
    let i = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => { if (!t) return; if (/^\s+$/.test(t)) { frag.appendChild(document.createTextNode(t)); return; } const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i++); s.textContent = t; frag.appendChild(s); });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) {
          if (/grad/.test(c.className)) { c.classList.add('w'); c.style.setProperty('--i', i++); } else walk(c);
        }
      });
    };
    walk(h); h.classList.add('wr');
  });
  const wio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); wio.unobserve(en.target); } }), { threshold: 0.4 });
  heads.forEach((h) => wio.observe(h));

  /* ---- cards that rise at different speeds and settle together ---- */
  const rise = [...document.querySelectorAll('[data-rise]')];
  if (!reduce && rise.length && matchMedia('(min-width: 64rem)').matches) {
    const paint = () => rise.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * 0.85)));
      el.style.translate = `0 ${((1 - p) * parseFloat(el.dataset.rise)).toFixed(1)}px`;
    });
    onScroll(paint); paint();
  }

  /* ---- stories: the card in front is in focus, the others step back ---- */
  const sr = document.getElementById('srail');
  if (sr) {
    const lis = [...sr.querySelectorAll('li')];
    const focus = () => {
      const pad = parseFloat(getComputedStyle(sr.querySelector('ul')).paddingLeft) || 0;
      const x = sr.scrollLeft + pad;
      let best = 0, bd = 1e9;
      lis.forEach((li, k) => { const d = Math.abs(li.offsetLeft - x); if (d < bd) { bd = d; best = k; } });
      if (sr.scrollLeft > sr.scrollWidth - sr.clientWidth - 4) best = lis.length - 1;
      lis.forEach((li, k) => li.classList.toggle('dim', k !== best));
    };
    sr.addEventListener('scroll', () => requestAnimationFrame(focus), { passive: true }); addEventListener('resize', focus); focus();
    lis.forEach((li) => li.addEventListener('click', (e) => { if (li.classList.contains('dim')) { e.preventDefault(); const pad = parseFloat(getComputedStyle(sr.querySelector('ul')).paddingLeft) || 0; sr.scrollTo({ left: li.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' }); } }));
  }
};

window.__ext8 = ({ reduce }) => {
  /* ---- Products mega menu: opens on click (and on hover with a mouse), preview follows the pointer or focus ---- */
  const btn = document.getElementById('pm-btn'), pm = document.getElementById('pm'), hdr = document.getElementById('hdr');
  if (!btn || !pm) return;
  const items = [...pm.querySelectorAll('.pm-it, .pm-aic')];
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  const mobile = matchMedia('(max-width: 64rem)');
  let open = false, hoverT = 0;
  const setOpen = (v, focusFirst) => {
    if (v === open) return; open = v;
    btn.setAttribute('aria-expanded', v); hdr.classList.toggle('pm-open', v); document.body.classList.toggle('pm-lock', v);
    if (v) { pm.hidden = false; requestAnimationFrame(() => pm.classList.add('in')); if (focusFirst) pm.querySelector('.pm-it').focus(); }
    else { pm.classList.remove('in'); setTimeout(() => { if (!open) pm.hidden = true; }, reduce ? 0 : 220); }
  };
  btn.addEventListener('click', () => setOpen(!open, false));
  btn.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true, true); } });
  /* with a mouse, hovering the Products link opens it; a short delay stops it flickering as the pointer passes */
  const enter = () => { if (!fine.matches || mobile.matches) return; clearTimeout(hoverT); hoverT = setTimeout(() => setOpen(true), 120); };
  const leave = () => { if (!fine.matches || mobile.matches) return; clearTimeout(hoverT); hoverT = setTimeout(() => setOpen(false), 260); };
  [btn, pm].forEach((el) => { el.addEventListener('mouseenter', enter); el.addEventListener('mouseleave', leave); });
  items.forEach((it) => it.addEventListener('click', () => setOpen(false)));
  document.addEventListener('click', (e) => { if (open && !pm.contains(e.target) && !btn.contains(e.target)) setOpen(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { setOpen(false); btn.focus(); } });
  /* arrow keys move through the products */
  pm.addEventListener('keydown', (e) => {
    if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
    const list = items, i = list.indexOf(document.activeElement);
    if (i < 0) return; e.preventDefault();
    list[(i + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length].focus();
  });
  document.getElementById('pm-back').addEventListener('click', () => { setOpen(false); btn.focus(); });
};

/* ---- editorial footer: the wordmark fills the width, rises in, and its letters part around the pointer ---- */
(function () {
  const w = document.getElementById('ft2-word'); if (!w) return;
  const L = [...w.querySelectorAll('span')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fit = () => {
    w.style.fontSize = '100px';
    const inner = L.reduce((a, s) => a + s.getBoundingClientRect().width, 0) || 1, cs = getComputedStyle(w);
    const room = w.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    w.style.fontSize = (100 * room / inner * .985).toFixed(2) + 'px';
  };
  addEventListener('resize', fit); if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); fit();
  new IntersectionObserver(([e]) => { if (e.isIntersecting) w.classList.add('in'); }, { threshold: .25 }).observe(w);
  if (reduce || matchMedia('(hover: none)').matches) return;
  let tx = L.map(() => 0), goal = L.map(() => 0), raf = 0;
  const tick = () => {
    let moving = false;
    L.forEach((s, k) => { tx[k] += (goal[k] - tx[k]) * .14; if (Math.abs(goal[k] - tx[k]) > .1) moving = true; s.style.setProperty('--x', tx[k].toFixed(2) + 'px'); });
    raf = moving ? requestAnimationFrame(tick) : 0;
  };
  w.addEventListener('pointermove', (e) => {
    const fs = parseFloat(w.style.fontSize) || 200;
    L.forEach((s, k) => {
      const r = s.getBoundingClientRect(), cx = r.left + r.width / 2 - (tx[k] || 0), d = cx - e.clientX;
      const f = Math.exp(-(d * d) / (2 * Math.pow(fs * .55, 2)));
      goal[k] = Math.sign(d || 1) * f * fs * .16;
    });
    if (!raf) raf = requestAnimationFrame(tick);
  });
  w.addEventListener('pointerleave', () => { goal = L.map(() => 0); if (!raf) raf = requestAnimationFrame(tick); });
})();

{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const onScroll = (fn) => { let q = false; addEventListener('scroll', () => { if (!q) { q = true; requestAnimationFrame(() => { q = false; fn(); }); } }, { passive: true }); };

  /* ---- reveal: fade and rise once, as each block enters ---- */
  const rio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); rio.unobserve(en.target); } }), { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.rv').forEach((el) => rio.observe(el));

  /* ---- videos: play only while visible, each with a pause control ---- */
  function videoCtl(video, ctrl) {
    let held = reduce, visible = false;
    const sync = () => { if (visible && !held) video.play().catch(() => {}); else video.pause(); };
    const label = () => {
      ctrl.querySelector('span').textContent = held ? 'Play video' : 'Pause video'; ctrl.setAttribute('aria-pressed', held);
      ctrl.querySelector('svg').innerHTML = held ? '<path d="M7 5v14l12-7z"/>' : '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>';
    };
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(); }, { threshold: 0.1 }).observe(video);
    ctrl.addEventListener('click', () => { held = !held; label(); sync(); });
    label();
  }
  window.__ext && window.__ext({ reduce, onScroll, esc });
  window.__ext2 && window.__ext2({ reduce, onScroll });
  window.__ext8 && window.__ext8({ reduce });
  /* ---- numbers count up once ---- */
  const cio = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, to = +el.dataset.to;
    if (reduce) { el.textContent = el.dataset.fmt ? to.toLocaleString('en-IN') : to; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = el.dataset.fmt ? Math.round(to * e).toLocaleString('en-IN') : Math.round(to * e); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  document.querySelectorAll('[data-to]').forEach((el) => cio.observe(el));

  /* ---- why Augastam: drag the handle between the tangled systems and the one record ---- */
  (function () {
    const ba = document.getElementById('ba'); if (!ba) return;
    const h = document.getElementById('ba-h');
    const B = [[14, 14], [38, 9], [62, 10], [86, 15], [9, 48], [91, 50], [15, 84], [38, 90], [62, 89], [85, 83]];
    const Aft = [[14, 12], [14, 31], [86, 12], [86, 31], [86, 50], [14, 50], [14, 69], [14, 88], [86, 69], [86, 88]];
    const wob = [[-160, 90], [120, -60], [-140, 120], [90, 140], [180, -80], [-170, 60], [140, -120], [-90, -130], [110, 110], [-150, -90]];
    const place = (ul, P) => [...document.getElementById(ul).children].forEach((li, i) => { li.style.left = P[i][0] + '%'; li.style.top = P[i][1] + '%'; });
    place('ba-nb', B); place('ba-na', Aft);
    const cx = 500, cy = 260;
    document.getElementById('ba-lb').innerHTML = B.map(([x, y], i) => { const X = x * 10, Y = y * 5.2, [a, b] = wob[i]; return `<path d="M${X} ${Y} C${X + a} ${Y + b} ${cx - a} ${cy - b} ${cx + (X < cx ? -60 : 60)} ${cy + (Y < cy ? -30 : 30)}"/>`; }).join('')
      + B.map(([x, y], i) => i % 3 === 0 ? `<circle cx="${(x * 10 + cx) / 2}" cy="${(y * 5.2 + cy) / 2}" r="7" class="warn"/>` : '').join('');
    document.getElementById('ba-la').innerHTML = Aft.map(([x, y]) => { const X = x * 10, Y = y * 5.2, ex = X < cx ? cx - 120 : cx + 120, sx = X < cx ? X + 95 : X - 95; return `<path d="M${sx} ${Y} C${(sx + ex) / 2} ${Y} ${(sx + ex) / 2} ${cy} ${ex} ${cy}"/>`; }).join('');
    let x = 50, drag = false;
    const set = (v) => { x = Math.max(4, Math.min(96, v)); ba.style.setProperty('--x', x + '%'); h.setAttribute('aria-valuenow', Math.round(x)); };
    const fromEv = (e) => { const r = ba.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    ba.addEventListener('pointerdown', (e) => { drag = true; ba.setPointerCapture(e.pointerId); ba.classList.add('drag'); fromEv(e); });
    ba.addEventListener('pointermove', (e) => { if (drag) fromEv(e); });
    ['pointerup', 'pointercancel'].forEach((n) => ba.addEventListener(n, () => { drag = false; ba.classList.remove('drag'); }));
    h.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { set(x - 5); e.preventDefault(); } if (e.key === 'ArrowRight') { set(x + 5); e.preventDefault(); } });
    /* on first view, sweep from the tangle to the record and settle in the middle */
    if (reduce) return;
    set(92);
    new IntersectionObserver(([e], o) => { if (!e.isIntersecting) return; o.disconnect(); const t0 = performance.now(), D = 1600;
      const step = (now) => { if (drag) return; const p = Math.min(1, (now - t0) / D); let v; if (p < .55) { const q = 1 - Math.pow(1 - p / .55, 3); v = 92 - q * 67; } else { const q = (p - .55) / .45, e = q < .5 ? 2 * q * q : 1 - Math.pow(-2 * q + 2, 2) / 2; v = 25 + e * 25; } set(v); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step); }, { threshold: 0.5 }).observe(ba);
  })();

  /* ---- how it works: the line fills as you read down the journey ---- */
  (function () {
    const list = document.getElementById('hw-list'); if (!list) return;
    const steps = [...list.querySelectorAll('.hw-s')], fill = document.getElementById('hw-fill'), bar = document.getElementById('hw-bar');
    const cur = document.getElementById('hw-cur'), ph = document.getElementById('hw-ph');
    const shots = [...document.querySelectorAll('#hw-st img')];
    const paint = () => {
      const r = list.getBoundingClientRect(), mid = innerHeight * 0.55;
      const p = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      fill.style.transform = `scaleY(${p.toFixed(4)})`;
      let a = 0; steps.forEach((s, i) => { const on = s.getBoundingClientRect().top < mid || reduce; s.classList.toggle('on', on); if (on) a = i; });
      bar.style.transform = `scaleX(${((a + 1) / steps.length).toFixed(3)})`;
      cur.textContent = String(a + 1).padStart(2, '0'); ph.textContent = steps[a].querySelector('.hw-k').textContent;
      if (shots[a] && !shots[a].classList.contains('on')) shots.forEach((im, i) => im.classList.toggle('on', i === a));
    };
    onScroll(paint); addEventListener('resize', paint); paint();
  })();

  /* ---- FAQ: one answer open at a time ---- */
  const fqs = [...document.querySelectorAll('.fq')];
  fqs.forEach((d) => d.addEventListener('toggle', () => { if (d.open) fqs.forEach((o) => { if (o !== d) o.open = false; }); }));

  /* ---- hero photo leans with the pointer ---- */
  (function () {
    const ph = document.getElementById('ag-ph'); if (!ph || reduce || !matchMedia('(pointer: fine)').matches) return;
    const box = ph.parentElement;
    box.addEventListener('pointermove', (e) => { const r = box.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; ph.style.transform = `perspective(1200px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 5).toFixed(2)}deg)`; });
    box.addEventListener('pointerleave', () => { ph.style.transform = ''; });
  })();

  /* ---- product bar: sticks under the top, highlights the section you are reading ---- */
  (function () {
    const bar = document.getElementById('pbar'); if (!bar) return;
    document.body.classList.add('has-pbar');
    const links = [...bar.querySelectorAll('.pb-links a')], ind = document.getElementById('pb-ind');
    const secs = links.map((a) => (a.getAttribute('href').startsWith('#') ? document.querySelector(a.getAttribute('href')) : null));
    const paint = () => {
      bar.classList.toggle('stuck', bar.getBoundingClientRect().top <= 0.5);
      const line = innerHeight * 0.4; let on = -1;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < line) on = i; });
      links.forEach((a, i) => a.classList.toggle('on', i === on));
      if (on < 0) { ind.style.opacity = 0; return; }
      const a = links[on], r = a.getBoundingClientRect(), pr = a.closest('ul').getBoundingClientRect();
      ind.style.opacity = 1; ind.style.width = r.width + 'px'; ind.style.transform = `translateX(${(r.left - pr.left).toFixed(1)}px)`;
    };
    onScroll(paint); addEventListener('resize', paint); paint();
  })();


  /* ---- care settings: OP, IP, ER and OT screens play in turn, or pick one ---- */
  (function () {
    const cs = document.getElementById('cs'); if (!cs) return;
    const tabs = [...cs.querySelectorAll('.cs-tabs button')], imgs = [...cs.querySelectorAll('.cs-st img')];
    const url = document.getElementById('cs-url'), cap = document.getElementById('cs-cap'), bar = document.getElementById('cs-bar');
    const caps = ["Outpatients: the day's queue, visit status and vitals, in one list.", 'Inpatients: overdue tasks, alerts and risk flags for every bed.', 'Emergency: triage beds, ESI scores and alerts from the door.', 'Operation theatre: bookings by surgeon, theatre and status.'];
    let i = 0, t0 = 0, run = false, hold = false; const D = 4200;
    const show = (k) => { i = k; tabs.forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); }); imgs.forEach((im, j) => im.classList.toggle('on', j === k)); url.textContent = imgs[k].dataset.u; cap.textContent = caps[k]; t0 = performance.now(); };
    tabs.forEach((b) => b.addEventListener('click', () => { show(+b.dataset.i); hold = true; bar.style.transform = 'scaleX(1)'; }));
    const loop = (now) => { if (!run) return; if (!hold) { const p = Math.min(1, (now - t0) / D); bar.style.transform = `scaleX(${p.toFixed(3)})`; if (p >= 1) show((i + 1) % imgs.length); } requestAnimationFrame(loop); };
    if (reduce) { bar.style.transform = 'scaleX(1)'; return; }
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !run) { run = true; t0 = performance.now(); requestAnimationFrame(loop); } else if (!e.isIntersecting) run = false; }, { threshold: 0.35 }).observe(cs);
  })();


  /* ---- most used features: full-height cards stack as you scroll; the one in front plays its screen ---- */
  (function () {
    const box = document.getElementById('stk'); if (!box) return;
    const cards = [...box.querySelectorAll('.sk')];
    const mq = matchMedia('(min-width: 900px)');
    const paint = () => {
      const H = innerHeight;
      cards.forEach((c, k) => {
        const r = c.getBoundingClientRect();
        if (r.top < H * .62) c.classList.add('sk-on'); else if (r.top > H) c.classList.remove('sk-on');
        if (!mq.matches || reduce) { c.style.transform = ''; c.style.setProperty('--dim', 0); return; }
        let depth = 0;
        for (let j = k + 1; j < cards.length; j++) {
          const rt = cards[j].getBoundingClientRect().top, stick = parseFloat(getComputedStyle(cards[j]).top);
          depth += Math.max(0, Math.min(1, (H - rt) / (H - stick)));
        }
        c.style.transform = depth ? `scale(${(1 - .04 * depth).toFixed(4)})` : '';
        c.style.setProperty('--dim', Math.min(.4, Math.max(0, depth - .15) * .14).toFixed(3));
      });
    };
    onScroll(paint); addEventListener('resize', paint); paint();
  })();

  /* ---- Augastam AI: the three tools take turns; click a tab to stay on it ---- */
  (function () {
    const st = document.getElementById('ai-st'); if (!st) return;
    const tbs = [...document.querySelectorAll('.ai-tb')], ps = [...st.querySelectorAll('.ap')], vid = document.getElementById('ai-vid2');
    const D = 8000; let i = 0, t0 = 0, run = false, hold = false;
    const show = (k, user) => {
      i = k; t0 = performance.now(); if (user) hold = true;
      tbs.forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); b.querySelector('.ai-pg i').style.transform = j < k ? 'scaleX(1)' : 'scaleX(0)'; });
      ps.forEach((p, j) => { p.classList.remove('on'); if (j === k) { void p.offsetWidth; p.classList.add('on'); } });
      if (vid) { if (k === 0 && run) vid.play().catch(() => {}); else vid.pause(); }
    };
    tbs.forEach((b, k) => b.addEventListener('click', () => show(k, true)));
    st.addEventListener('mouseenter', () => { hold = true; });
    const loop = (now) => {
      if (!run) return;
      if (!hold && !reduce) { const p = Math.min(1, (now - t0) / D); tbs[i].querySelector('.ai-pg i').style.transform = `scaleX(${p.toFixed(3)})`; if (p >= 1) show((i + 1) % tbs.length); }
      requestAnimationFrame(loop);
    };
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !run) { run = true; show(i); requestAnimationFrame(loop); }
      else if (!e.isIntersecting) { run = false; if (vid) vid.pause(); }
    }, { threshold: 0.35 }).observe(st);
  })();

  /* ---- product bar turns see-through while it sits over a dark band ---- */
  (function () {
    const pb = document.getElementById('pbar'); if (!pb) return;
    const darks = [...document.querySelectorAll('.ag-dark')];
    const set = () => {
      document.documentElement.style.setProperty('--pbh', pb.offsetHeight + 'px');
      const y = pb.getBoundingClientRect().bottom - 2, top = pb.getBoundingClientRect().top + 2;
      pb.classList.toggle('ov', darks.some((d) => { const r = d.getBoundingClientRect(); return r.top <= top && r.bottom >= y; }));
    };
    onScroll(set); addEventListener('resize', set); set();
  })();
}

{
  /* ---- Miracle HIS: module tabs take turns while visible; a click holds the chosen one ---- */
  const tabs = [...document.querySelectorAll('.mt')], panes = [...document.querySelectorAll('.mp')], box = document.getElementById('mps');
  if (tabs.length && box) {
    const D = 6000, red = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, t0 = performance.now(), hold = red, vis = false;
    const show = (k) => { i = k; t0 = performance.now();
      tabs.forEach((b, j) => { b.classList.toggle('on', j === k); b.setAttribute('aria-selected', j === k); b.querySelector('.mt-p b').style.transform = 'scaleX(0)'; });
      panes.forEach((p, j) => p.classList.toggle('on', j === k)); };
    tabs.forEach((b, k) => b.addEventListener('click', () => { hold = true; show(k); }));
    const loop = (now) => { if (vis && !hold) { const p = Math.min(1, (now - t0) / D); tabs[i].querySelector('.mt-p b').style.transform = `scaleX(${p.toFixed(3)})`; if (p >= 1) show((i + 1) % tabs.length); } requestAnimationFrame(loop); };
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis) t0 = performance.now(); }, { threshold: .3 }).observe(box);
    requestAnimationFrame(loop);
  }
  /* FAQ: one open at a time */
  const qs = [...document.querySelectorAll('.mfq')];
  qs.forEach((d) => d.addEventListener('toggle', () => { if (d.open) qs.forEach((o) => { if (o !== d) o.open = false; }); }));
}

/* ---- hero: live product demo with a guided cursor; click any module to take over ---- */
(function () {
  var app = document.querySelector('[data-app]'); if (!app) return;
  var $ = function (s) { return app.querySelector(s); }, $$ = function (s) { return [].slice.call(app.querySelectorAll(s)); };
  var cur = $('[data-cur]'), toast = $('[data-toast]'), crumb = $('[data-crumb]');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var timers = [], user = false, playing = false;
  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clear() { timers.forEach(clearTimeout); timers = []; }
  function moveTo(el) { if (!el) return; var a = app.getBoundingClientRect(), r = el.getBoundingClientRect(); cur.style.transform = 'translate(' + (r.left - a.left + r.width * .55) + 'px,' + (r.top - a.top + r.height * .55) + 'px)'; }
  function click(el) { cur.classList.remove('clk'); void cur.offsetWidth; cur.classList.add('clk'); if (el && el.classList.contains('ap-btn')) { el.classList.add('press'); setTimeout(function () { el.classList.remove('press'); }, 160); } }
  function say(t) { toast.textContent = t; toast.classList.add('in'); later(function () { toast.classList.remove('in'); }, 1800); }
  function fmt(n, el) { var d = el.dataset; return (d.pre || '') + (d.int !== undefined ? Math.round(n).toLocaleString('en-IN') : n.toFixed(1).replace(/\.0$/, d.suf === '%' ? '' : '.0')) + (d.suf || ''); }
  function tween(el, to, ms) { var from = parseFloat(el.dataset.cur || el.dataset.tw) * .6, t0 = performance.now(); el.dataset.cur = to; (function f(t) { var k = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(from + (to - from) * e, el); if (k < 1) requestAnimationFrame(f); })(t0); }
  function show(v) {
    $$('.ap-n').forEach(function (n) { n.classList.toggle('on', n.dataset.v === v); });
    $$('.ap-v').forEach(function (s) { s.classList.toggle('on', s.dataset.view === v); });
    crumb.textContent = $('.ap-n[data-v="' + v + '"] span').textContent;
    reset(v);
  }
  function reset(v) {
    if (v === 'cc') { $$('[data-tw]').forEach(function (b) { tween(b, parseFloat(b.dataset.tw), 1100); }); $$('.ap-al p').forEach(function (p, i) { p.classList.remove('in'); setTimeout(function () { p.classList.add('in'); }, 400 + i * 350); }); $$('.hx-bars i').forEach(function (b) { b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; }); }
    if (v === 'opd') { var q = $$('.ap-q'); q.forEach(function (li, i) { li.className = 'ap-q ' + (i === 0 ? 'qc' : 'qw'); li.querySelector('em').textContent = i === 0 ? 'In consult' : 'Waiting'; }); }
    if (v === 'ipd') { var b = $$('.ap-beds i'); b.forEach(function (x) { x.classList.remove('hl'); }); b[3].className = 'f'; b[7].className = 'c'; $('[data-occ]').textContent = '31 of 36 occupied'; }
    if (v === 'bill') { $('[data-line]').classList.remove('in'); $('[data-flag]').classList.remove('done'); $('[data-total]').textContent = '₹19,350'; }
  }
  var act = {
    call: function () { var q = $$('.ap-q'), c = q.findIndex(function (x) { return x.classList.contains('qc'); }); if (c < 0 || c + 1 >= q.length) { reset('opd'); return; } q[c].className = 'ap-q qd'; q[c].querySelector('em').textContent = 'Done'; q[c + 1].className = 'ap-q qc'; q[c + 1].querySelector('em').textContent = 'In consult'; say('Token ' + q[c + 1].querySelector('b').textContent + ' called to Room 12'); },
    admit: function () { var b = $$('.ap-beds i'), f = b.find(function (x) { return x.classList.contains('f'); }); if (!f) { reset('ipd'); return; } f.className = 'o hl'; setTimeout(function () { f.classList.remove('hl'); }, 900); var n = b.filter(function (x) { return x.classList.contains('o'); }).length; $('[data-occ]').textContent = n + ' of 36 occupied'; say('Bed ' + (b.indexOf(f) + 1) + ' allotted · Ward 4B'); },
    addbill: function () { if ($('[data-line]').classList.contains('in')) { reset('bill'); return; } $('[data-line]').classList.add('in'); $('[data-flag]').classList.add('done'); var t = $('[data-total]'), t0 = performance.now(); (function f(t1) { var k = Math.min(1, (t1 - t0) / 700); t.textContent = '₹' + Math.round(19350 + 18200 * k).toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(f); })(t0); say('₹18,200 recovered and added to the bill'); }
  };
  ['call', 'admit', 'addbill'].forEach(function (k) { var b = $('[data-' + k + ']'); b.addEventListener('click', function () { act[k](); }); });
  $$('.ap-n').forEach(function (n) { n.addEventListener('click', function () { show(n.dataset.v); }); });
  function takeOver() { if (user) return; user = true; clear(); app.classList.add('user'); }
  app.addEventListener('pointerdown', takeOver);
  // scripted tour
  function nav(v, at) { later(function () { moveTo($('.ap-n[data-v="' + v + '"]')); }, at); later(function () { click(); show(v); }, at + 750); }
  function press(sel, at) { later(function () { moveTo($(sel)); }, at); later(function () { click($(sel)); $(sel).click(); }, at + 750); }
  function tour() {
    if (user) return; clear(); var t = 0;
    nav('cc', t); t += 3600;
    nav('opd', t); press('[data-call]', t + 1300); press('[data-call]', t + 3000); t += 5000;
    nav('ipd', t); press('[data-admit]', t + 1300); press('[data-admit]', t + 2900); t += 4800;
    nav('bill', t); press('[data-addbill]', t + 1500); t += 4600;
    later(tour, t);
  }
  if (reduce) { show('cc'); return; }
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting && !playing && !user) { playing = true; tour(); } else if (!e[0].isIntersecting && playing && !user) { playing = false; clear(); } }, { threshold: .3 });
  io.observe(app);
})();

/* ---- demo form: validate and show a thank-you ---- */
(function () {
  var f = document.querySelector('[data-demo-form]'); if (!f) return;
  f.addEventListener('submit', function (e) {
    e.preventDefault(); var ok = true;
    [].forEach.call(f.querySelectorAll('[required]'), function (i) { var bad = !i.value.trim() || (i.type === 'email' && !/^\S+@\S+\.\S+$/.test(i.value)); i.classList.toggle('bad', bad); if (bad && ok) { i.focus(); ok = false; } });
    if (!ok) return;
    f.querySelector('[data-nm]').textContent = f.name.value.trim().split(' ')[0];
    f.querySelector('.mh-fm-body').hidden = true; f.querySelector('.mh-fm-ok').hidden = false;
  });
})();

/* ---- section transitions: each section opens from a rounded inset and its content rises in; layers drift at different speeds ---- */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var secs = [].slice.call(document.querySelectorAll('main > section:not(#hero)'));
  secs.forEach(function (s) { s.classList.add('mx'); });
  var px = [];
  function add(sel, k) { [].forEach.call(document.querySelectorAll(sel), function (el) { el.setAttribute('data-px', ''); px.push([el, k]); }); }
  add('.mh-amb-bg img', .18); add('.mh-bk2-bg img', .2);          // photos move slower than the page
  add('#unified .hb', -.06); add('#demo .mh-fm', -.07);           // foreground cards move a touch faster
  add('#modules .mps', -.03); add('#scale .mh-st', -.04); add('#dash .dr-split > :last-child', -.05);
  var ticking = false;
  function run() {
    ticking = false; var vh = innerHeight;
    secs.forEach(function (s) {
      var r = s.getBoundingClientRect(); if (r.top > vh || r.bottom < 0) return;
      var p = Math.max(0, Math.min(1, (vh - r.top) / (vh * .6))), e = 1 - Math.pow(1 - p, 3);
      s.style.setProperty('--mx', e.toFixed(3));
      var ins = (1 - e) * 5, rad = (1 - e) * 48;
      s.style.clipPath = e >= .999 ? 'none' : 'inset(0 ' + ins.toFixed(2) + '% round ' + rad.toFixed(1) + 'px)';
    });
    px.forEach(function (a) { var el = a[0], r = el.parentElement.getBoundingClientRect(); if (r.bottom < -200 || r.top > vh + 200) return; var c = r.top + r.height / 2 - vh / 2; el.style.transform = 'translate3d(0,' + (c * a[1]).toFixed(1) + 'px,0)' + (el.tagName === 'IMG' && el.closest('.mh-amb-bg') ? ' scaleX(-1)' : ''); });
  }
  function on() { if (!ticking) { ticking = true; requestAnimationFrame(run); } }
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); run();
})();

/* ---- live dashboards: switch revenue grouping, hover the trend, beds change live, bill flagged items ---- */
(function () {
  var db = document.querySelector('[data-db]'); if (!db) return;
  var $ = function (s) { return db.querySelector(s); }, $$ = function (s) { return [].slice.call(db.querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sets = [
    { d: [62, 58, 60, 52, 55, 44, 47, 36, 40, 28, 31, 20], lab: 'All departments', delta: '+18% this quarter' },
    { d: [55, 57, 50, 52, 46, 48, 41, 43, 35, 38, 30, 26], lab: 'Top 10 doctors', delta: '+12% this quarter' },
    { d: [60, 54, 56, 50, 44, 46, 40, 34, 36, 30, 24, 18], lab: 'Insurance and TPA', delta: '+21% this quarter' }];
  var cur = sets[0].d.slice(), si = 0, hover = -1;
  var plot = $('[data-plot]'), line = $('[data-line]'), area = $('[data-area]'), dot = $('[data-dot]'), tip = $('[data-tip]'), guide = $('[data-guide]');
  function x(i) { return i * 100 / 11; }
  function val(y) { return (2.2 + (70 - y) * 0.06).toFixed(1); }
  function draw() {
    var p = cur.map(function (y, i) { return (i ? 'L' : 'M') + x(i).toFixed(2) + ' ' + y.toFixed(2); }).join(' ');
    line.setAttribute('d', p); area.setAttribute('d', p + ' L100 70 L0 70Z');
    var i = hover < 0 ? 11 : hover, w = plot.clientWidth, h = plot.clientHeight, px = x(i) / 100 * w, py = cur[i] / 70 * h;
    dot.style.left = px + 'px'; dot.style.top = py + 'px';
    tip.style.left = Math.min(w - 50, Math.max(50, px)) + 'px'; tip.style.top = py + 'px';
    tip.querySelector('b').textContent = '₹' + val(cur[i]) + ' Cr';
    tip.querySelector('small').textContent = 'Week ' + (i + 1) + ' · ' + sets[si].lab;
    guide.style.left = px + 'px'; guide.style.opacity = hover < 0 ? 0 : 1;
  }
  function morph(to) { var from = cur.slice(), t0 = performance.now(); (function f(t) { var k = Math.min(1, (t - t0) / 650), e = 1 - Math.pow(1 - k, 3); cur = from.map(function (v, i) { return v + (to[i] - v) * e; }); draw(); if (k < 1) requestAnimationFrame(f); })(t0); }
  $$('.db-seg button').forEach(function (b) { b.addEventListener('click', function () { si = +b.dataset.s; $$('.db-seg button').forEach(function (o) { o.classList.toggle('on', o === b); }); $('[data-delta]').textContent = sets[si].delta; morph(sets[si].d); }); });
  plot.addEventListener('pointermove', function (e) { var r = plot.getBoundingClientRect(); hover = Math.max(0, Math.min(11, Math.round((e.clientX - r.left) / r.width * 11))); draw(); });
  plot.addEventListener('pointerleave', function () { hover = -1; draw(); });
  addEventListener('resize', draw);
  // draw-in when visible
  var started = false;
  function start() {
    if (started) return; started = true;
    if (!reduce) { var target = sets[0].d.slice(); cur = target.map(function () { return 70; }); morph(target); } else draw();
    if (reduce) return;
    // beds change live
    var beds = $$('[data-beds] i');
    setInterval(function () {
      var r = beds.filter(function (b) { return b.classList.contains('r'); }), f = beds.filter(function (b) { return b.classList.contains('f'); }), o = beds.filter(function (b) { return b.classList.contains('o'); });
      var pick, roll = Math.random();
      if (roll < .4 && r.length) { pick = r[Math.floor(Math.random() * r.length)]; pick.className = 'f'; }
      else if (roll < .75 && f.length) { pick = f[Math.floor(Math.random() * f.length)]; pick.className = 'o'; }
      else if (o.length) { pick = o[Math.floor(Math.random() * o.length)]; pick.className = 'r'; }
      if (pick) { pick.classList.add('pop'); setTimeout(function () { pick.classList.remove('pop'); }, 400); }
      var n = beds.filter(function (b) { return b.classList.contains('o'); }).length;
      $('[data-occ]').firstChild.nodeValue = n;
    }, 1800);
    // auto-bill one item at a time, then reset
    var k = 0; setInterval(function () { var li = $$('[data-ul] li'); if (li.every(function (l) { return l.classList.contains('ok'); })) { reset(); return; } var n = li.filter(function (l) { return !l.classList.contains('ok'); })[0]; if (n && k++ % 2) bill(n); }, 2600);
  }
  // unbilled list
  var ub = 30200, ubEl = $('[data-ub]');
  function setUb(v) { var from = ub, t0 = performance.now(); ub = v; (function f(t) { var q = Math.min(1, (t - t0) / 600); ubEl.textContent = '₹' + Math.round(from + (v - from) * q).toLocaleString('en-IN'); if (q < 1) requestAnimationFrame(f); })(t0); ubEl.classList.toggle('zero', v === 0); }
  function bill(li) { if (li.classList.contains('ok')) return; li.classList.add('ok'); li.querySelector('button').textContent = 'Billed'; setUb(ub - +li.dataset.v); }
  function reset() { $$('[data-ul] li').forEach(function (l) { l.classList.remove('ok'); l.querySelector('button').textContent = 'Bill'; }); setUb(30200); }
  $$('[data-ul] li').forEach(function (li) { li.querySelector('button').addEventListener('click', function () { bill(li); }); });
  var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { start(); io.disconnect(); } }, { threshold: .3 });
  io.observe(db); draw();
})();


document.querySelectorAll('video[data-muted]').forEach(v=>{v.muted=true;if(v.autoplay)v.play().catch(()=>{});});
['click','change','input','submit','error','load'].forEach(t=>document.querySelectorAll('[data-on-'+t+']').forEach(el=>el.addEventListener(t,new Function('event',el.getAttribute('data-on-'+t)).bind(el))));
