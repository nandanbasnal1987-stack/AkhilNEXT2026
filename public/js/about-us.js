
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

window.__ext5 = ({ reduce }) => {
  /* ---- mission, vision and values: a photo follows the pointer on hover ---- */
  const box = document.getElementById('hov-img'); if (!box) return;
  const img = box.querySelector('img');
  const fine = matchMedia('(hover: hover) and (pointer: fine)');
  let x = 0, y = 0, tx = 0, ty = 0, on = false, raf = 0;
  const loop = () => { x += (tx - x) * (reduce ? 1 : 0.16); y += (ty - y) * (reduce ? 1 : 0.16); box.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`; if (on || Math.abs(tx - x) > 0.5) raf = requestAnimationFrame(loop); };
  document.querySelectorAll('[data-img]').forEach((el) => {
    el.addEventListener('pointerenter', (e) => {
      if (!fine.matches || e.pointerType !== 'mouse') return;
      if (img.getAttribute('src') !== el.dataset.img) img.src = el.dataset.img;
      tx = e.clientX + 24; ty = e.clientY - 150; if (!on) { x = tx; y = ty; }
      on = true; box.classList.add('on'); el.classList.add('hot'); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    });
    el.addEventListener('pointermove', (e) => { if (!on) return; tx = e.clientX + 24; ty = e.clientY - 150; });
    el.addEventListener('pointerleave', () => { on = false; box.classList.remove('on'); el.classList.remove('hot'); });
  });
  addEventListener('scroll', () => { if (on) { on = false; box.classList.remove('on'); document.querySelectorAll('.hot').forEach((h) => h.classList.remove('hot')); } }, { passive: true });
};

window.__ext6 = ({ reduce }) => {
  /* ---- compliance: open a certificate large ---- */
  const box = document.getElementById('cert-box'); if (!box) return;
  const img = box.querySelector('img');
  document.querySelectorAll('.cc.doc').forEach((b) => b.addEventListener('click', () => { img.src = b.dataset.full; img.alt = b.getAttribute('aria-label').replace('View the ', ''); box.showModal(); }));
  box.querySelector('.cb-x').addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  if (reduce) document.querySelector('.cmq').classList.add('still');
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
  videoCtl(document.getElementById('lf-video'), document.getElementById('lf-ctrl'));
  window.__ext && window.__ext({ reduce, onScroll, esc });
  window.__ext2 && window.__ext2({ reduce, onScroll });
  window.__ext5 && window.__ext5({ reduce, onScroll });
  window.__ext6 && window.__ext6({ reduce, onScroll });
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
  /* ---- rails: drag with the mouse, swipe, scroll, arrows and keys ---- */
  function rail(id, prevId, nextId, barId) {
    const el = document.getElementById(id), prev = document.getElementById(prevId), next = document.getElementById(nextId), bar = barId && document.getElementById(barId);
    const items = [...el.querySelectorAll('li')];
    const gap = () => parseFloat(getComputedStyle(el.querySelector('ul')).columnGap) || 20;
    const stepW = () => (items[0] ? items[0].getBoundingClientRect().width + gap() : 320);
    const go = (d) => el.scrollBy({ left: d * stepW(), behavior: reduce ? 'auto' : 'smooth' });
    prev && prev.addEventListener('click', () => go(-1)); next && next.addEventListener('click', () => go(1));
    el.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); } });
    const sync = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (prev) prev.disabled = el.scrollLeft < 4; if (next) next.disabled = el.scrollLeft > max - 4;
      if (bar) { const w = Math.max(12, el.clientWidth / el.scrollWidth * 100); bar.style.setProperty('--w', w + '%'); bar.style.width = w + '%'; bar.style.transform = `translateX(${(max ? el.scrollLeft / max : 0) * (100 / w * 100 - 100)}%)`; }
      el.dispatchEvent(new CustomEvent('railmove'));
    };
    el.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true }); addEventListener('resize', sync); sync();
    /* mouse drag with a little momentum; touch uses native scrolling */
    let down = false, moved = false, sx = 0, sl = 0, lx = 0, lt = 0, v = 0, raf = 0;
    el.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse' || e.button !== 0) return; down = true; moved = false; sx = lx = e.clientX; sl = el.scrollLeft; lt = performance.now(); v = 0; cancelAnimationFrame(raf); });
    addEventListener('pointermove', (e) => {
      if (!down) return; const dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 5) { moved = true; el.classList.add('drag'); }
      if (moved) { el.scrollLeft = sl - dx; const now = performance.now(); v = (e.clientX - lx) / Math.max(1, now - lt); lx = e.clientX; lt = now; }
    });
    addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (!moved) return;
      setTimeout(() => el.classList.remove('drag'), 0);
      if (reduce) return;
      let vel = -v * 16;
      const glide = () => { el.scrollLeft += vel; vel *= 0.92; if (Math.abs(vel) > 0.5) raf = requestAnimationFrame(glide); else { const w = stepW(); el.scrollTo({ left: Math.round(el.scrollLeft / w) * w, behavior: 'smooth' }); } };
      raf = requestAnimationFrame(glide);
    });
    el.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    return el;
  }


  /* ---- hero: the film fills the screen, then pulls back into a wall of Akhil moments ---- */
  (function () {
    const sec = document.getElementById('hero'), pin = document.getElementById('ab-pin'), mz = document.getElementById('mz');
    if (!pin) return;
    const hv = document.getElementById('hero-v'), vids = [...mz.querySelectorAll('.mz-v')];
    videoCtl(hv, document.getElementById('hero-ctrl'));
    if (reduce) { sec.classList.add('still'); pin.style.setProperty('--k', 0); return; }
    let S0 = 5, cur = 0, goal = 0, raf = 0, tilesOn = false;
    const size = () => {
      const W = pin.clientWidth, H = pin.clientHeight, g = parseFloat(getComputedStyle(mz).rowGap) || 8;
      S0 = Math.max(W / ((W - 4 * g) / 5), H / ((H - 4 * g) / 5)) * 1.002;
    };
    const apply = () => {
      const e = cur < 0.5 ? 4 * cur * cur * cur : 1 - Math.pow(-2 * cur + 2, 3) / 2;   /* ease in and out */
      const sc = S0 + (1 - S0) * e;
      mz.style.transform = `scale(${sc.toFixed(4)})`;
      pin.style.setProperty('--k', e.toFixed(4)); pin.classList.toggle('past', e > 0.3);
      const on = e > 0.04;
      if (on !== tilesOn) { tilesOn = on; vids.forEach((v) => { if (on) v.play().catch(() => {}); else v.pause(); }); }
    };
    const tick = () => { cur += (goal - cur) * 0.16; apply(); if (Math.abs(goal - cur) > 0.0005) raf = requestAnimationFrame(tick); else { cur = goal; apply(); raf = 0; } };
    const paint = () => {
      const run = sec.offsetHeight - innerHeight, r = sec.getBoundingClientRect();
      goal = Math.min(1, Math.max(0, (-r.top - innerHeight * 0.06) / (run * 0.72)));
      if (!raf) raf = requestAnimationFrame(tick);
    };
    size(); apply(); onScroll(paint); addEventListener('resize', () => { size(); apply(); paint(); }); paint();
  })();

  /* ---- the line lights up word by word as you scroll, as on the home page ---- */
  (function () {
    const wp = document.getElementById('words-p'), ws = document.getElementById('words');
    if (!wp) return;
    const wrapWords = (node, hi) => node.textContent.split(/(\s+)/).map((w) => /\s+/.test(w) ? w : `<span${hi ? ' class="hi"' : ''}>${esc(w)}</span>`).join('');
    wp.innerHTML = [...wp.childNodes].map((n) => n.nodeType === 3 ? wrapWords(n, false) : wrapWords(n, true)).join('');
    const spans = [...wp.querySelectorAll('span')];
    const light = () => { const r = ws.getBoundingClientRect(), total = r.height - innerHeight; const p = Math.min(1, Math.max(0, -r.top / (total * 0.85))); const n = Math.round(p * spans.length); spans.forEach((sp, i) => sp.classList.toggle('lit', i < n)); };
    if (reduce) spans.forEach((sp) => sp.classList.add('lit')); else { onScroll(light); light(); }
  })();

  /* ---- our network: client discs orbit the Akhil mark, a little faster while you scroll ---- */
  (function () {
    const stage = document.getElementById('ob-stage'), ring = document.getElementById('ob-ring');
    if (!stage) return;
    const obs = [...ring.querySelectorAll('.ob')], n = obs.length;
    let t = 0, last = 0, boost = 0, run = false, hold = false, lastY = scrollY, speed = 0.14;
    obs.forEach((o) => { o.addEventListener('mouseenter', () => { hold = true; o.classList.add('hot'); }); o.addEventListener('mouseleave', () => { hold = false; o.classList.remove('hot'); }); });
    const place = () => {
      const W = stage.clientWidth, s = Math.min(1, W / 760);
      obs.forEach((o, i) => {
        const a = (i / n) * Math.PI * 2 + t;
        const x = Math.cos(a) * 330 * s, y = Math.sin(a) * 150 * s;
        const depth = (Math.sin(a) + 1) / 2;
        o.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${(0.8 + depth * 0.28).toFixed(4)})`;
        o.style.zIndex = depth > 0.5 ? 60 + Math.round(depth * 40) : Math.round(depth * 40);
        o.style.opacity = (0.72 + depth * 0.28).toFixed(3);
      });
    };
    const loop = (now) => {
      if (!run) return;
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      const dy = Math.abs(scrollY - lastY); lastY = scrollY;
      boost += (Math.min(0.9, dy * 0.012) - boost) * 0.06;          /* eases in and out, never jumps */
      speed += ((hold ? 0 : 0.14 + boost) - speed) * 0.08;
      if (!reduce) t += dt * speed;
      place(); requestAnimationFrame(loop);
    };
    place();
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !run) { run = true; last = 0; requestAnimationFrame(loop); } else if (!e.isIntersecting) run = false; }).observe(stage);
    addEventListener('resize', place);
  })();

  /* ---- journey: a dashed path from the logo through every chapter; it fills blue and the
          Akhil triangle rides its tip as you scroll ---- */
  (function () {
    const wrap = document.getElementById('ab-path'), svg = document.getElementById('jp');
    if (!wrap) return;
    const base = document.getElementById('jp-base'), fill = document.getElementById('jp-fill'), mp = document.getElementById('jp-mp');
    const tip = document.getElementById('jp-tip'), core = document.getElementById('ob-core');
    const cards = [...document.querySelectorAll('.jc')];
    let L = 0, samples = [], nodes = [];
    const build = () => {
      const wr = wrap.getBoundingClientRect(), W = wr.width, oy = wr.top;
      svg.setAttribute('width', W); svg.setAttribute('height', wrap.offsetHeight); svg.setAttribute('viewBox', `0 0 ${W} ${wrap.offsetHeight}`);
      const cr = core.getBoundingClientRect();
      const x0 = cr.left - wr.left + cr.width / 2, y0 = cr.bottom - oy + 6;
      const narrow = innerWidth < 720;
      let d = `M${x0} ${y0}`, py = y0, px = x0; nodes = [];
      cards.forEach((c, i) => {
        const r = c.getBoundingClientRect();
        const side = narrow ? r.left - wr.left + 14 : (c.classList.contains('r') ? r.right - wr.left - 28 : r.left - wr.left + 28);
        const top = r.top - oy, mid = top + 22;
        /* an S-curve from where the line is to this chapter's side, then straight down beside it */
        const head = document.querySelector('.jr-head').getBoundingClientRect().top - oy;
        const cy = i === 0 ? Math.max(py + 130, head - 20) : Math.max(py + 130, top - 70);
        d += ` L${px} ${cy - 90}`;
        d += ` C${px} ${cy - 20} ${side} ${cy - 70} ${side} ${cy}`;
        d += ` L${side} ${r.bottom - oy}`;
        nodes.push({ y: mid, el: c });
        px = side; py = r.bottom - oy;
      });
      d += ` L${px} ${py + 60}`;
      [base, fill, mp].forEach((p) => p.setAttribute('d', d));
      L = base.getTotalLength();
      mp.style.strokeDasharray = `${L} ${L}`;
      samples = []; const N = Math.max(1200, Math.round(L / 3));
      for (let i = 0; i <= N; i++) { const pt = base.getPointAtLength(L * i / N); samples.push([L * i / N, pt.x, pt.y]); }
      paint();
    };
    const at = (y) => { /* length where the path reaches height y, interpolated between samples */
      const last = samples.length - 1;
      if (y <= samples[0][2]) return samples[0][0]; if (y >= samples[last][2]) return samples[last][0];
      let lo = 0, hi = last;
      while (lo < hi) { const m = (lo + hi) >> 1; if (samples[m][2] < y) lo = m + 1; else hi = m; }
      const a = samples[Math.max(0, lo - 1)], b = samples[lo], f = b[2] === a[2] ? 1 : (y - a[2]) / (b[2] - a[2]);
      return a[0] + (b[0] - a[0]) * f;
    };
    let cur = 0, goal = 0, ang = 90, raf = 0, turning = false;
    const draw = () => {
      const pt = base.getPointAtLength(cur), ah = base.getPointAtLength(Math.min(L, cur + 6)), bh = base.getPointAtLength(Math.max(0, cur - 6));
      let ta = Math.atan2(ah.y - bh.y, ah.x - bh.x) * 180 / Math.PI;
      let dA = ((ta - ang + 540) % 360) - 180; ang += dA * 0.22; turning = Math.abs(dA) > 0.4;      /* turn smoothly through the bends */
      mp.style.strokeDashoffset = (L - cur).toFixed(2);
      tip.style.transform = `translate3d(${pt.x.toFixed(2)}px, ${pt.y.toFixed(2)}px, 0) rotate(${ang.toFixed(2)}deg)`;
      tip.classList.toggle('on', cur > 2 && cur < L - 2);
      nodes.forEach((n) => n.el.classList.toggle('on', pt.y >= n.y - 10 || reduce));
    };
    const tick = () => {
      cur += (goal - cur) * 0.14;
      draw();
      if (Math.abs(goal - cur) > 0.3 || turning) raf = requestAnimationFrame(tick); else { cur = goal; draw(); raf = 0; }
    };
    const paint = () => {
      if (!samples.length) return;
      const wr = wrap.getBoundingClientRect();
      goal = reduce ? L : at(innerHeight * 0.55 - wr.top);
      if (reduce) { cur = goal; draw(); return; }
      if (!raf) raf = requestAnimationFrame(tick);
    };
    onScroll(paint);
    let rt; const re = () => { clearTimeout(rt); rt = setTimeout(build, 120); };
    addEventListener('resize', re);
    addEventListener('load', build);
    new ResizeObserver(re).observe(wrap);
    build();
  })();

  const top = document.getElementById('totop');
  if (top) addEventListener('scroll', () => top.classList.toggle('show', scrollY > 900), { passive: true });
}


document.querySelectorAll('video[data-muted]').forEach(v=>{v.muted=true;if(v.autoplay)v.play().catch(()=>{});});
['click','change','input','submit','error','load'].forEach(t=>document.querySelectorAll('[data-on-'+t+']').forEach(el=>el.addEventListener(t,new Function('event',el.getAttribute('data-on-'+t)).bind(el))));
