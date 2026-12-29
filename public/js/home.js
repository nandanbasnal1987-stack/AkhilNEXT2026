
window.__MEDIA={"ai-1-listen.mp4": "/assets/07db34b029.mp4", "ai-1-listen.jpg": "/assets/c6b0b06187.jpg", "ai-2-languages.mp4": "/assets/e2fb021131.mp4", "ai-2-languages.jpg": "/assets/03cbae4225.jpg", "ai-3-structure.mp4": "/assets/f5ada7ab9a.mp4", "ai-3-structure.jpg": "/assets/6f7fc7d3f0.jpg", "ai-4-review.mp4": "/assets/b814637fa3.mp4", "ai-4-review.jpg": "/assets/c92bbc044d.jpg"};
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

window.__ext3 = ({ reduce, onScroll }) => {
  /* ---- Augastam AI: cards fly in from the corners and settle over the heading ---- */
  const sec = document.getElementById('augastam-ai'); if (!sec) return;
  const cards = [...sec.querySelectorAll('.ag')], head = sec.querySelector('.aig-head');
  const wide = matchMedia('(min-width: 64rem)');
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  function paint() {
    if (!wide.matches || reduce) { cards.forEach((c) => { c.style.transform = ''; c.style.opacity = ''; }); head.style.cssText = ''; sec.classList.remove('pinned'); sec.style.removeProperty('--hub'); sec.style.removeProperty('--runs'); return; }
    sec.classList.add('pinned');
    const r = sec.getBoundingClientRect(), len = sec.offsetHeight - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / len));
    cards.forEach((c, i) => {
      const t = ease(Math.min(1, Math.max(0, (p - 0.08 - i * 0.04) / 0.55)));
      const fx = +c.style.getPropertyValue('--fx'), fy = +c.style.getPropertyValue('--fy');
      c.style.transform = `translate3d(${(fx * (1 - t) * 62).toFixed(2)}vw, ${(fy * (1 - t) * 70).toFixed(2)}vh, 0) rotate(${(fx * fy * (1 - t) * 10).toFixed(2)}deg) scale(${(0.7 + 0.3 * t).toFixed(3)})`;
      c.style.opacity = Math.min(1, t * 1.6).toFixed(3);
    });
    const h = Math.min(1, Math.max(0, (p - 0.2) / 0.45));
    head.style.opacity = (1 - h * 0.85).toFixed(3);
    head.style.filter = `blur(${(h * 6).toFixed(1)}px)`;
    head.style.transform = `scale(${(1 - h * 0.08).toFixed(3)})`;
    /* the suite hub lands once all four cards are in, then the row of places it runs */
    sec.style.setProperty('--hub', ease(Math.min(1, Math.max(0, (p - 0.62) / 0.16))).toFixed(3));
    sec.style.setProperty('--runs', ease(Math.min(1, Math.max(0, (p - 0.7) / 0.16))).toFixed(3));
  }
  onScroll(paint); addEventListener('resize', paint); wide.addEventListener('change', paint); paint();
};

window.__ext4 = ({ reduce }) => {
  /* ---- Augastam AI walkthrough: four short clips, played as chapters ---- */
  const v = document.getElementById('axv'); if (!v) return;
  const chs = [...document.querySelectorAll('.ch')], cos = [...document.querySelectorAll('.co')], play = document.getElementById('axv-play');
  const clips = ['ai-1-listen', 'ai-2-languages', 'ai-3-structure', 'ai-4-review'];
  let cur = 0, visible = false, held = reduce;
  function show(i, autoplay) {
    cur = (i + clips.length) % clips.length;
    chs.forEach((c, k) => { c.setAttribute('aria-pressed', k === cur); c.classList.toggle('done', k < cur); c.style.setProperty('--p', k < cur ? 1 : 0); });
    cos.forEach((c, k) => c.classList.toggle('on', k === cur));
    v.poster = window.__MEDIA ? __MEDIA[clips[cur] + '.jpg'] : `media/${clips[cur]}.jpg`; v.src = window.__MEDIA ? __MEDIA[clips[cur] + '.mp4'] : `media/${clips[cur]}.mp4`;
    if (autoplay) v.play().catch(() => { play.hidden = false; });
  }
  v.addEventListener('timeupdate', () => { if (v.duration) chs[cur].style.setProperty('--p', (v.currentTime / v.duration).toFixed(3)); });
  v.addEventListener('ended', () => show(cur + 1, visible && !held));
  v.addEventListener('play', () => { play.hidden = true; });
  chs.forEach((c, k) => c.addEventListener('click', () => { held = false; show(k, true); }));
  play.addEventListener('click', () => { held = false; v.play(); });
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible && !held) v.play().catch(() => { play.hidden = false; }); else v.pause();
    if (visible && held) play.hidden = false;
  }, { threshold: 0.35 }).observe(v);
  show(0, false);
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

window.__ext7 = ({ reduce, onScroll }) => {
  /* ---- patient journey: the section pins to the screen; each full-screen card slides in from the right over the last ---- */
  const sec = document.getElementById('workflow'), row = document.getElementById('dj-row');
  if (!sec || !row) return;
  sec.classList.add('dj--hstack');
  const cards = [...row.children], n = cards.length;
  const wide = matchMedia('(min-width: 64rem)');
  const ease = (t) => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let cur = 0, goal = 0, raf = 0, on = false;
  const draw = () => {
    cards.forEach((c, k) => {
      const inP = k === 0 ? 1 : ease(Math.max(0, Math.min(1, cur - (k - 1))));   /* 0 = waiting off the right edge, 1 = in place */
      const under = ease(Math.max(0, Math.min(1, cur - k)));                      /* how much the next card covers this one */
      const x = (1 - inP) * 100, s = 1 - under * .08, sx = -under * 6;
      c.style.transform = `translate3d(calc(${x.toFixed(3)}% + ${sx.toFixed(3)}vw), 0, 0) scale(${s.toFixed(4)})`;
      c.style.setProperty('--dim', (under * .55).toFixed(3));
      c.style.setProperty('--v', inP.toFixed(3));
      c.style.zIndex = k + 1;
    });
  };
  const tick = () => { cur += (goal - cur) * .14; draw(); if (Math.abs(goal - cur) > .0008) raf = requestAnimationFrame(tick); else { cur = goal; draw(); raf = 0; } };
  const paint = (now) => {
    if (!on) return;
    const r = sec.getBoundingClientRect(), span = r.height - innerHeight;
    goal = Math.max(0, Math.min(1, -r.top / span)) * (n - 1);
    if (now === true) { cur = goal; draw(); return; }
    if (!raf) raf = requestAnimationFrame(tick);
  };
  const measure = () => {
    on = wide.matches && !reduce;
    sec.classList.toggle('dj--pin', on);
    if (!on) { sec.style.height = ''; cards.forEach((c) => { c.style.transform = ''; c.style.zIndex = ''; c.style.setProperty('--dim', 0); c.style.setProperty('--v', 1); }); return; }
    sec.style.height = (innerHeight * (1 + (n - 1) * .85)) + 'px';
    paint(true);
  };
  onScroll(paint); addEventListener('resize', measure); wide.addEventListener('change', measure); addEventListener('load', measure); measure();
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

/* ---- round 21: opening sequence and section transitions ---- */
(function () {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* 1. opening: only the hero film shows first, then the page eases in */
  const start = () => {
    if (!root.classList.contains('intro')) return;
    root.classList.add('intro-run');
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('intro')));
    setTimeout(() => root.classList.remove('intro-run'), 2600);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(start, 650));
  else setTimeout(start, 650);
  setTimeout(start, 2500);   /* never leave the page hidden */
  if (reduce) return;

  /* 2. hero hands over: the copy drifts up and fades, the film settles back */
  const hero = document.getElementById('hero'), copy = hero && hero.querySelector('.hv-copy'), bg = hero && hero.querySelector('.hv-bg');
  /* 3. sections open from a rounded card to full width while their content rises */
  const secs = [...document.querySelectorAll('main section.sec, main section.comp, main section.nm')]
    .filter((s) => !s.querySelector('.vr, [class*="stick"], .pinned'));
  secs.forEach((s) => s.classList.add('sx'));
  let raf = 0;
  const draw = () => {
    raf = 0;
    const H = innerHeight;
    if (hero && copy) {
      const r = hero.getBoundingClientRect(), p = Math.max(0, Math.min(1, -r.top / (r.height * .75)));
      if (!root.classList.contains('intro') && !root.classList.contains('intro-run')) {
        copy.style.transform = p ? `translate3d(0, ${(-p * 90).toFixed(1)}px, 0)` : '';
        copy.style.opacity = p ? (1 - p * 1.1).toFixed(3) : '';
      }
      if (bg) bg.style.transform = p ? `scale(${(1 + p * .08).toFixed(4)})` : '';
    }
    secs.forEach((s) => {
      const t = s.getBoundingClientRect().top;
      const p = Math.max(0, Math.min(1, (H - t) / (H * .7)));
      const e = 1 - Math.pow(1 - p, 3);
      if (e >= .999) { s.style.clipPath = ''; s.style.setProperty('--sx', 1); return; }
      const inset = ((1 - e) * 5).toFixed(3), rad = ((1 - e) * 56).toFixed(1);
      s.style.clipPath = `inset(0 ${inset}vw 0 ${inset}vw round ${rad}px ${rad}px 0 0)`;
      s.style.setProperty('--sx', e.toFixed(3));
    });
  };
  const ask = () => { if (!raf) raf = requestAnimationFrame(draw); };
  addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); draw();
})();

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
  videoCtl(document.getElementById('hv-video'), document.getElementById('hv-ctrl'));
  window.__ext && window.__ext({ reduce, onScroll, esc });
  window.__ext2 && window.__ext2({ reduce, onScroll });
  window.__ext3 && window.__ext3({ reduce, onScroll });
  window.__ext4 && window.__ext4({ reduce, onScroll });
  window.__ext5 && window.__ext5({ reduce, onScroll });
  window.__ext6 && window.__ext6({ reduce });
  window.__ext7 && window.__ext7({ reduce, onScroll });
  window.__ext8 && window.__ext8({ reduce });
  if (document.getElementById('film')) videoCtl(document.getElementById('film'), document.getElementById('film-ctrl'));

  /* ---- hero board: tilted back, flattens as you scroll, leans toward the pointer ---- */
  (function () {
    const tilt = document.getElementById('hv-tilt'), hero = document.getElementById('screens');
    const wide = matchMedia('(min-width: 64rem)');
    if (reduce) return;
    let px = 0, py = 0, sp = 0;
    const paint = () => {
      if (!wide.matches) return;
      const r = hero.getBoundingClientRect();
      sp = Math.min(1, Math.max(0, (innerHeight * 0.95 - r.top) / (innerHeight * 0.7)));
      tilt.style.setProperty('--rx', (10 * (1 - sp) - py * 3).toFixed(2));
      tilt.style.setProperty('--ry', (px * 5).toFixed(2));
      tilt.style.setProperty('--sc', (0.8 + 0.2 * sp).toFixed(3)); tilt.style.setProperty('--sp', sp.toFixed(3));
    };
    onScroll(paint); addEventListener('resize', paint); paint();
    hero.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse') return; const r = tilt.getBoundingClientRect(); px = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2))); py = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / (r.height))); paint(); });
    hero.addEventListener('pointerleave', () => { px = 0; py = 0; paint(); });
  })();

  /* ---- numbers count up once ---- */
  const cio = new IntersectionObserver((es) => es.forEach((en) => {
    if (!en.isIntersecting) return; cio.unobserve(en.target);
    const el = en.target, to = +el.dataset.to;
    if (reduce) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1400;
    const step = (now) => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(step); };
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
  const prail = rail('prail', 'pr-prev', 'pr-next', 'pr-bar');
  rail('srail', 'st-prev', 'st-next');

  /* care-setting buttons jump the product rail and follow it */
  const segs = [...document.querySelectorAll('.seg button')], pItems = [...prail.querySelectorAll('li')];
  segs.forEach((b) => b.addEventListener('click', () => {
    const first = pItems.find((li) => li.dataset.g === b.dataset.j);
    const pad = parseFloat(getComputedStyle(prail.querySelector('ul')).paddingLeft) || 0;
    prail.scrollTo({ left: first.offsetLeft - pad, behavior: reduce ? 'auto' : 'smooth' });
  }));
  prail.addEventListener('railmove', () => {
    const pad = parseFloat(getComputedStyle(prail.querySelector('ul')).paddingLeft) || 0, x = prail.scrollLeft + pad + 40;
    let cur = pItems[0]; pItems.forEach((li) => { if (li.offsetLeft <= x) cur = li; });
    if (prail.scrollLeft > prail.scrollWidth - prail.clientWidth - 4) cur = pItems[pItems.length - 1];
    segs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.j === cur.dataset.g));
  });

  /* ---- journey film: vertical scroll moves the cards sideways ---- */
  (function () {
    const hs = document.getElementById('hs'), track = document.getElementById('hs-track'), row = document.getElementById('wcards');
    if (!hs) return;
    const wide = matchMedia('(min-width: 64rem)'); let dist = 0;
    function measure() {
      if (!wide.matches || reduce) { hs.style.height = ''; row.style.transform = ''; dist = 0; return; }
      const cs = getComputedStyle(track); dist = Math.max(0, row.scrollWidth - (track.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
      hs.style.height = (innerHeight * 1.4 + dist * 1.15) + 'px'; paint();
    }
    function paint() {
      if (!dist) return; const r = hs.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (-r.top - innerHeight * .15) / (r.height - innerHeight * 1.4)));
      row.style.transform = `translate3d(${(-dist * p).toFixed(1)}px, 0, 0)`;
    }
    onScroll(paint); addEventListener('resize', measure); wide.addEventListener('change', measure); addEventListener('load', measure); measure();
    const wio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('seen'); wio.unobserve(en.target); } }), { threshold: 0.15 });
    document.querySelectorAll('.wcard').forEach((c) => wio.observe(c));
  })();

  /* ---- words light up with scroll ---- */
  (function () {
    const wp = document.getElementById('words-p'), ws = document.getElementById('words');
    const wrapWords = (node, hi) => node.textContent.split(/(\s+)/).map((w) => /\s+/.test(w) ? w : `<span${hi ? ' class="hi"' : ''}>${esc(w)}</span>`).join('');
    wp.innerHTML = [...wp.childNodes].map((n) => n.nodeType === 3 ? wrapWords(n, false) : wrapWords(n, true)).join('');
    const spans = [...wp.querySelectorAll('span')];
    const light = () => { const r = ws.getBoundingClientRect(), total = r.height - innerHeight; const p = Math.min(1, Math.max(0, -r.top / (total * 0.85))); const n = Math.round(p * spans.length); spans.forEach((s, i) => s.classList.toggle('lit', i < n)); };
    if (reduce) spans.forEach((s) => s.classList.add('lit')); else { onScroll(light); light(); }
  })();

  /* ---- Akhil AI: the open item follows the scroll ---- */
  (function () {
    const sec = document.getElementById('ai'), its = [...sec.querySelectorAll('.dx-it')], vs = [...sec.querySelectorAll('.dx-v')];
    const N = its.length, mq = matchMedia('(min-width: 64rem)'); let cur = -1;
    function pick(i) {
      if (i === cur) return; cur = i;
      its.forEach((el, j) => { el.classList.toggle('on', j === i); el.classList.toggle('past', j < i); el.querySelector('.dx-btn').setAttribute('aria-expanded', j === i); });
      vs.forEach((el, j) => el.classList.toggle('on', j === i));
    }
    const range = () => { const r = sec.getBoundingClientRect(); return { top: r.top + scrollY, len: sec.offsetHeight - innerHeight }; };
    function paint() {
      if (!mq.matches) return;
      const { top, len } = range(); const p = Math.min(.9999, Math.max(0, (scrollY - top) / len)) * N, i = Math.floor(p); pick(i);
      its.forEach((el, j) => el.style.setProperty('--p', j < i ? 1 : j === i ? (p - i).toFixed(3) : 0));
    }
    its.forEach((el, i) => el.querySelector('.dx-btn').addEventListener('click', () => {
      if (mq.matches) { const { top, len } = range(); scrollTo({ top: top + len * (i + .12) / N, behavior: reduce ? 'auto' : 'smooth' }); } else pick(i);
    }));
    onScroll(paint); addEventListener('resize', paint); mq.addEventListener('change', () => { cur = -1; pick(0); paint(); });
    pick(0); paint();
  })();

  /* ---- platform hub, cycling every 4.5 seconds ---- */
  const NODES = [
    ['Miracle HIS', 'Admissions, orders, nursing and billing write to the same record.'],
    ['Augastam EMR', 'Consult notes, prescriptions and orders from every OPD.'],
    ['Miracle LIS', 'Samples and validated results flow back to the doctor and the bill.'],
    ['Miracle RIS', 'Scans, reports and PCPNDT records, linked to the same patient.'],
    ['Billing and TPA', 'Charges are captured as care happens, and claims go out complete.'],
    ['Mobile apps', 'Patients, doctors and leadership see the same data on their phones.']
  ];
  (function () {
    const integ = document.getElementById('integ'); if (!integ) return;
    const hub = document.getElementById('hub'), svg = hub.querySelector('svg'), core = document.getElementById('core');
    const say = document.getElementById('say'), sayT = document.getElementById('say-t'), sayD = document.getElementById('say-d'), dotsEl = document.getElementById('say-dots');
    const NS = 'http://www.w3.org/2000/svg', flows = [], nodes = [], pks = [], dots = [];
    const HDUR = 4500; let hIdx = -1, hTimer = null, hVis = false, hHold = false;
    NODES.forEach(([n], i) => {
      const a = (i / NODES.length) * Math.PI * 2 - Math.PI / 2, x = +(50 + 42 * Math.cos(a)).toFixed(2), y = +(50 + 42 * Math.sin(a)).toFixed(2);
      const mk = (cl) => { const l = document.createElementNS(NS, 'line'); l.setAttribute('x1', 50); l.setAttribute('y1', 50); l.setAttribute('x2', x); l.setAttribute('y2', y); l.setAttribute('vector-effect', 'non-scaling-stroke'); if (cl) l.setAttribute('class', cl); svg.appendChild(l); return l; };
      mk(); flows.push(mk('f'));
      const pk = document.createElementNS(NS, 'circle'); pk.setAttribute('r', '1.5'); pk.setAttribute('class', 'pk');
      const am = document.createElementNS(NS, 'animateMotion'); am.setAttribute('dur', '1.3s'); am.setAttribute('repeatCount', 'indefinite'); am.setAttribute('path', i % 2 ? `M50 50 L${x} ${y}` : `M${x} ${y} L50 50`);
      pk.appendChild(am); svg.appendChild(pk); pks.push(pk);
      const b = document.createElement('button'); b.type = 'button'; b.className = 'node'; b.textContent = n; b.style.left = x + '%'; b.style.top = y + '%';
      b.addEventListener('click', () => hPick(i)); hub.appendChild(b); nodes.push(b);
      const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Show ' + n); d.addEventListener('click', () => hPick(i)); dotsEl.appendChild(d); dots.push(d);
    });
    function hRun() {
      clearTimeout(hTimer); if (hIdx < 0) return;
      const d = dots[hIdx]; d.classList.remove('run');
      if (reduce || !hVis || hHold) return;
      void d.offsetWidth; d.style.setProperty('--dur', HDUR + 'ms'); d.classList.add('run');
      hTimer = setTimeout(() => hPick(hIdx + 1), HDUR);
    }
    function hPick(i) {
      hIdx = (i + NODES.length) % NODES.length;
      nodes.forEach((o, j) => o.classList.toggle('on', j === hIdx)); flows.forEach((f, j) => f.classList.toggle('on', j === hIdx)); pks.forEach((p, j) => p.classList.toggle('on', j === hIdx));
      dots.forEach((d, j) => { d.classList.remove('run'); d.classList.toggle('done', j < hIdx); d.setAttribute('aria-pressed', j === hIdx); });
      sayT.textContent = NODES[hIdx][0]; sayD.textContent = NODES[hIdx][1];
      say.classList.remove('swap'); void say.offsetWidth; say.classList.add('swap');
      core.classList.remove('ping'); void core.offsetWidth; core.classList.add('ping'); core.kick && core.kick();
      hRun();
    }
    [hub, say].forEach((el) => { el.addEventListener('mouseenter', () => { hHold = true; integ.classList.add('paused'); clearTimeout(hTimer); }); el.addEventListener('mouseleave', () => { hHold = false; integ.classList.remove('paused'); hRun(); }); });
    new IntersectionObserver(([en]) => { hVis = en.isIntersecting; if (hVis && hIdx < 0) hPick(0); else hRun(); }, { threshold: 0.35 }).observe(hub);

    /* the dot sphere at the centre */
    const cv = core.querySelector('canvas.dots'); if (!cv) return;
    const ctx = cv.getContext('2d');
    const SH = [[1.00, 0.0, 2400], [0.92, 2.1, 1800], [0.84, 4.3, 1300]], P = [];
    SH.forEach(([r, ph, n]) => { const g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 2, rr = Math.sqrt(1 - y * y), a = i * g; P.push([Math.cos(a) * rr, y, Math.sin(a) * rr, r, ph]); } });
    let W = 0, S = 1, t = 0, kick = 0, run = false, last = 0;
    core.kick = () => { kick = 1; };
    const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; S = d; cv.width = W * d; cv.height = W * d; };
    const n3 = (x, y, z, k) => Math.sin(x * 2.1 + k) * Math.cos(y * 1.7 - k * .8) * .55 + Math.sin(y * 2.9 + z * 1.3 + k * 1.3) * .3 + Math.cos(z * 3.3 - x * 1.1 + k * .6) * .25;
    function draw() {
      if (!W) size(); if (!W) return;
      ctx.setTransform(S, 0, 0, S, 0, 0); ctx.clearRect(0, 0, W, W);
      const c = W / 2, R = W * .33, ay = t * .22, ax = Math.sin(t * .13) * .5 + .35, sy = Math.sin(ay), cy = Math.cos(ay), sx = Math.sin(ax), cx = Math.cos(ax), amp = .19 + kick * .12;
      for (let i = 0; i < P.length; i++) {
        const p = P[i], k = t * .55 + p[4], d = p[3] * (1 + amp * n3(p[0] * 1.4, p[1] * 1.4, p[2] * 1.4, k));
        const x = p[0] * d, y = p[1] * d, z = p[2] * d, x1 = x * cy + z * sy, z1 = -x * sy + z * cy, y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const f = (z2 + 1.3) / 2.6, rim = Math.max(0, .45 - Math.abs(z2)) * 1.3, a = Math.min(1, .12 + f * .5 + rim), s = .7 + f * 1.1;
        ctx.fillStyle = f > .55 ? `rgba(0,${74 + f * 40 | 0},${170 + f * 50 | 0},${a})` : `rgba(40,130,230,${a * .8})`;
        ctx.fillRect(c + x1 * R - s / 2, c + y2 * R - s / 2, s, s);
      }
    }
    function loop(now) { if (!run) return; const dt = Math.min(.05, (now - (last || now)) / 1000); last = now; t += dt; kick = Math.max(0, kick - dt * 1.4); draw(); requestAnimationFrame(loop); }
    addEventListener('resize', () => { size(); draw(); });
    if (reduce) { size(); t = 2; draw(); return; }
    new IntersectionObserver((e) => { const v = e[0].isIntersecting; if (v && !run) { run = true; last = 0; requestAnimationFrame(loop); } else if (!v) run = false; }).observe(cv);
  })();

  /* back to top */
  const top = document.getElementById('totop');
  addEventListener('scroll', () => top.classList.toggle('show', scrollY > 900), { passive: true });
}


document.querySelectorAll('video[data-muted]').forEach(v=>{v.muted=true;if(v.autoplay)v.play().catch(()=>{});});
['click','change','input','submit','error','load'].forEach(t=>document.querySelectorAll('[data-on-'+t+']').forEach(el=>el.addEventListener(t,new Function('event',el.getAttribute('data-on-'+t)).bind(el))));
