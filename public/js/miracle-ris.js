
{
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---- 1. hero: reveal, then cards fly into the screen as it flattens ---- */
  const heroEl = document.getElementById('hero'), tilt = document.getElementById('tilt');
  requestAnimationFrame(() => requestAnimationFrame(() => heroEl.classList.add('ready')));
  const fcs = [...document.querySelectorAll('.fc')];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let base = [], endY = 1, cur = 0, goal = 0, running = false;
  function measure() {
    base = fcs.map((f) => ({ x: f.offsetLeft + f.offsetWidth / 2, y: f.offsetTop + f.offsetHeight / 2, w: f.offsetWidth }));
    const stageTop = tilt.parentElement.getBoundingClientRect().top + scrollY;
    endY = Math.max(240, stageTop - 96);
  }
  function paint(p) {
    tilt.style.setProperty('--rx', (14 * (1 - p)).toFixed(2) + 'deg');
    tilt.style.setProperty('--sc', (0.94 + 0.06 * p).toFixed(3));
    tilt.style.setProperty('--op', (0.62 + 0.38 * p).toFixed(3));
    if (!fcs.length || getComputedStyle(fcs[0].parentElement).display === 'none') return;
    const hr = heroEl.getBoundingClientRect();
    fcs.forEach((f, i) => {
      const tEl = document.querySelector(f.dataset.dock); if (!tEl) return;
      const local = clamp((p - i * 0.04) / 0.86);
      const e = ease(local);
      const t = tEl.getBoundingClientRect();
      const tx = t.left - hr.left + t.width * (+f.dataset.ax || 0.5), ty = t.top - hr.top + t.height / 2;
      const s = 1 + (Math.max(0.42, Math.min(1, t.width / base[i].w)) - 1) * e;
      const dx = (tx - base[i].x) * e, dy = (ty - base[i].y) * e;
      f.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      f.style.setProperty('--k', (1 - e).toFixed(3));
      f.style.opacity = (1 - clamp((local - 0.62) / 0.24)).toFixed(3);
      tEl.classList.toggle('docked', local > 0.88);
    });
  }
  function tick() {
    cur += (goal - cur) * 0.14;
    if (Math.abs(goal - cur) < 0.0008) cur = goal;
    paint(cur);
    running = cur !== goal; if (running) requestAnimationFrame(tick);
  }
  const onScroll = () => { goal = clamp(scrollY / endY); if (!running) { running = true; requestAnimationFrame(tick); } };
  if (reduce) { tilt.style.setProperty('--rx', '0deg'); tilt.style.setProperty('--sc', '1'); tilt.style.setProperty('--op', '1'); }
  else {
    measure(); onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', () => { fcs.forEach((f) => (f.style.transform = '')); measure(); paint(cur); onScroll(); });
    addEventListener('load', () => { measure(); paint(cur); });
  }

  /* ---- 1. hero product: sample studies ---- */
  const STATUS = ['Scheduled', 'In scan', 'To report', 'Signed'];
  const studies = [
    { id: 1, t: 'CT brain, plain', mod: 'CT', room: 'CT 1', at: '10:30', pri: 'stat', acc: 'ACC-20419', from: 'Emergency', wait: '12 min', s: 2, img: 5723883 },
    { id: 2, t: 'MRI lumbar spine', mod: 'MRI', room: 'MRI 1', at: '10:00', pri: '', acc: 'ACC-20412', from: 'OPD', wait: '34 min', s: 2, img: 4226139 },
    { id: 3, t: 'Chest PA view', mod: 'X-ray', room: 'X-ray 1', at: '10:45', pri: 'urgent', acc: 'ACC-20421', from: 'IPD', wait: '8 min', s: 2, img: 4225877 },
    { id: 4, t: 'USG whole abdomen', mod: 'USG', room: 'USG 2', at: '09:20', pri: '', acc: 'ACC-20398', from: 'OPD', wait: 'Done', s: 3, img: 8460231 },
    { id: 5, t: 'Mammography, bilateral', mod: 'Mammo', room: 'Mammo 1', at: '11:15', pri: '', acc: 'ACC-20426', from: 'OPD', wait: 'Next', s: 0, img: 4225925 },
    { id: 6, t: 'CT angiography', mod: 'CT', room: 'CT 1', at: '11:30', pri: 'urgent', acc: 'ACC-20428', from: 'IPD', wait: 'Scanning', s: 1, img: 5723883 }
  ];
  const TABS = [
    { k: 'all', n: 'All', f: () => true },
    { k: 'stat', n: 'STAT', f: (x) => x.pri === 'stat' },
    { k: 'report', n: 'To report', f: (x) => x.s === 2 },
    { k: 'signed', n: 'Signed', f: (x) => x.s === 3 }
  ];
  const tabsEl = document.getElementById('tabs'), list = document.getElementById('list'), panel = document.getElementById('study'), toast = document.getElementById('toast'), toastT = document.getElementById('toast-t');
  let tab = 'all', sel = 1, tt;
  const order = (a, b) => (a.s === 3) - (b.s === 3) || (b.pri === 'stat') - (a.pri === 'stat') || (b.pri === 'urgent') - (a.pri === 'urgent') || a.id - b.id;
  function drawTabs() {
    tabsEl.innerHTML = TABS.map((t) => `<button type="button" role="tab" aria-selected="${t.k === tab}" data-k="${t.k}">${t.n}<span>${studies.filter(t.f).length}</span></button>`).join('');
  }
  function drawList(anim) {
    const rows = studies.filter(TABS.find((t) => t.k === tab).f).sort(order);
    list.innerHTML = rows.length ? rows.map((x, i) => `<li${anim ? ` class="in" style="--i:${i}"` : ''}><button type="button" class="row" role="option" aria-selected="${x.id === sel}" data-id="${x.id}">
      <span class="p ${x.pri}"></span><span class="t">${esc(x.t)}</span><span class="pill s${x.s}">${STATUS[x.s]}</span>
      <span class="m">${esc(x.room)} · ${x.at}${x.pri === 'stat' ? ' · STAT' : ''}</span></button></li>`).join('') : '<li class="m" style="padding:14px">Nothing here yet.</li>';
  }
  function drawStudy(anim) {
    const x = studies.find((y) => y.id === sel);
    panel.innerHTML = `<div class="scan"><img src="https://images.pexels.com/photos/${x.img}/pexels-photo-${x.img}.jpeg?auto=compress&cs=tinysrgb&w=600" alt="" loading="lazy"><span>${esc(x.mod)} · ${esc(x.acc)}</span></div>
      <div><h3>${esc(x.t)}</h3><dl><dt>From</dt><dd>${esc(x.from)}</dd><dt>Room</dt><dd>${esc(x.room)}, ${x.at}</dd><dt>Waiting</dt><dd>${esc(x.wait)}</dd></dl></div>
      <div class="draft"><b>${x.s === 3 ? 'Signed report' : 'Report draft, CT template'}</b><i></i><i></i><i></i></div>
      <button type="button" class="sign" ${x.s !== 2 ? 'disabled' : ''}>${x.s === 3 ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>Report signed' : x.s === 2 ? 'Sign report' : x.s === 1 ? 'Scan in progress' : 'Waiting for scan'}</button>`;
    if (anim) { panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap'); }
  }
  tabsEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (!b) return; tab = b.dataset.k; drawTabs(); drawList(true); });
  list.addEventListener('click', (e) => { const b = e.target.closest('.row'); if (!b) return; sel = +b.dataset.id; drawList(false); drawStudy(true); });
  panel.addEventListener('click', (e) => {
    const b = e.target.closest('.sign'); if (!b || b.disabled) return;
    const x = studies.find((y) => y.id === sel); x.s = 3; x.wait = 'Done';
    drawTabs(); drawList(false); drawStudy(true);
    toastT.textContent = `${x.t} report sent to the ${x.from === 'Emergency' ? 'emergency doctor' : 'referring doctor'}`;
    toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 2800);
  });
  drawTabs(); drawList(!reduce); drawStudy(false);

  /* ---- 2. film: play only when visible, with a pause control ---- */
  const film = document.getElementById('film'), ctrl = document.getElementById('film-ctrl');
  let held = reduce;
  const sync = (vis) => { if (vis && !held) film.play().catch(() => {}); else film.pause(); };
  let visible = false;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; sync(visible); }, { threshold: 0.15 }).observe(film);
  const label = () => { ctrl.querySelector('span').textContent = held ? 'Play video' : 'Pause video'; ctrl.setAttribute('aria-pressed', held); ctrl.querySelector('svg').innerHTML = held ? '<path d="M7 5v14l12-7z"/>' : '<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>'; };
  ctrl.addEventListener('click', () => { held = !held; label(); sync(visible); });
  label();
  /* workflow cards: vertical scroll moves the row sideways on wide screens */
  const hs = document.getElementById('hs'), track = document.getElementById('hs-track'), row = document.getElementById('wcards');
  const wide = matchMedia('(min-width: 64rem)');
  let dist = 0, hq = false;
  function hsMeasure() {
    if (!wide.matches || reduce) { hs.style.height = ''; row.style.transform = ''; dist = 0; return; }
    const cs = getComputedStyle(track); dist = Math.max(0, row.scrollWidth - (track.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
    hs.style.height = (innerHeight * 1.4 + dist * 1.15) + 'px';
    hsPaint();
  }
  function hsPaint() {
    hq = false; if (!dist) return;
    const r = hs.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (-r.top - innerHeight * .15) / (r.height - innerHeight * 1.4)));
    row.style.transform = `translate3d(${(-dist * p).toFixed(1)}px, 0, 0)`;
    row.style.setProperty('--p', p.toFixed(3));
  }
  addEventListener('scroll', () => { if (!hq && dist) { hq = true; requestAnimationFrame(hsPaint); } }, { passive: true });
  addEventListener('resize', hsMeasure); wide.addEventListener('change', hsMeasure);
  addEventListener('load', hsMeasure); hsMeasure();
  const wio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('seen'); wio.unobserve(en.target); } }), { threshold: 0.15 });
  document.querySelectorAll('.wcard').forEach((c) => wio.observe(c));

  /* ---- 3. words light up with scroll ---- */
  const wp = document.getElementById('words-p'), ws = document.getElementById('words');
  const wrapWords = (node, hi) => node.textContent.split(/(\s+)/).map((w) => /\s+/.test(w) ? w : `<span${hi ? ' class="hi"' : ''}>${esc(w)}</span>`).join('');
  wp.innerHTML = [...wp.childNodes].map((n) => n.nodeType === 3 ? wrapWords(n, false) : wrapWords(n, true)).join('');
  const spans = [...wp.querySelectorAll('span')];
  let ticking = false;
  const light = () => {
    ticking = false;
    const r = ws.getBoundingClientRect(), total = r.height - innerHeight;
    const p = Math.min(1, Math.max(0, -r.top / (total * 0.85)));
    const n = Math.round(p * spans.length);
    spans.forEach((s, i) => s.classList.toggle('lit', i < n));
  };
  if (reduce) spans.forEach((s) => s.classList.add('lit'));
  else { addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(light); } }, { passive: true }); light(); }

  /* ---- 5. departments: the active item follows the scroll ---- */
  (function () {
    const sec = document.getElementById('dx'), its = [...sec.querySelectorAll('.dx-it')], vs = [...sec.querySelectorAll('.dx-v')];
    const N = its.length, mq = matchMedia('(min-width: 64rem)'); let cur = -1;
    function pick(i) {
      if (i === cur) return; cur = i;
      its.forEach((el, j) => { el.classList.toggle('on', j === i); el.classList.toggle('past', j < i); el.querySelector('.dx-btn').setAttribute('aria-expanded', j === i); });
      vs.forEach((el, j) => el.classList.toggle('on', j === i));
    }
    function range() { const r = sec.getBoundingClientRect(); return { top: r.top + scrollY, len: sec.offsetHeight - innerHeight }; }
    function onScroll() {
      if (!mq.matches) return;
      const { top, len } = range(); const p = Math.min(.9999, Math.max(0, (scrollY - top) / len)) * N;
      const i = Math.floor(p); pick(i);
      its.forEach((el, j) => el.style.setProperty('--p', j < i ? 1 : j === i ? (p - i).toFixed(3) : 0));
    }
    its.forEach((el, i) => el.querySelector('.dx-btn').addEventListener('click', () => {
      if (mq.matches) { const { top, len } = range(); scrollTo({ top: top + len * (i + .12) / N, behavior: reduce ? 'auto' : 'smooth' }); }
      else pick(i);
    }));
    let tk = false; addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(() => { tk = false; onScroll(); }); } }, { passive: true });
    addEventListener('resize', onScroll); mq.addEventListener('change', () => { cur = -1; pick(0); onScroll(); });
    pick(0); onScroll();
  })();

  /* ---- 6. integration hub, cycling every 4.5 seconds ---- */
  const NODES = [
    ['Miracle HMIS', 'Orders, billing and the patient record flow both ways.'],
    ['Modalities', 'DICOM worklist sends patient and study details to every scanner.'],
    ['PACS', 'Images are stored and opened from the worklist, linked by accession number.'],
    ['HL7 systems', 'Orders and results are exchanged with other hospital systems.'],
    ['Patient and Doctor Apps', 'Signed reports appear on their phones.'],
    ['SMS, WhatsApp, email', 'Reports are delivered automatically once signed.']
  ];
  const integ = document.getElementById('integ'), hub = document.getElementById('hub'), svg = hub.querySelector('svg'), core = document.getElementById('core');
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
    b.addEventListener('click', () => hPick(i));
    hub.appendChild(b); nodes.push(b);
    const d = document.createElement('button'); d.type = 'button'; d.setAttribute('aria-label', 'Show ' + n); d.addEventListener('click', () => hPick(i)); dotsEl.appendChild(d); dots.push(d);
  });
  function hRun() {
    clearTimeout(hTimer);
    if (hIdx < 0) return;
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

  /* features: heading and cards fade up as they enter */
  const fio = new IntersectionObserver((es) => es.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('seen'); fio.unobserve(en.target); } }), { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  const fh = document.querySelector('#features .sec-head'); if (fh) fio.observe(fh);
  document.querySelectorAll('#features .tile').forEach((t, i) => { t.style.setProperty('--td', ([0, 1, 0, 1, 2, 0, 1][i] || 0) * 0.09 + 's'); fio.observe(t); });

  /* particle sphere */
  (function () {
    const cv = core.querySelector('canvas.dots'); if (!cv) return;
    const ctx = cv.getContext('2d');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SH = [[1.00, 0.0, 2400], [0.92, 2.1, 1800], [0.84, 4.3, 1300]];
    const P = [];
    SH.forEach(([r, ph, n]) => { const g = Math.PI * (3 - Math.sqrt(5)); for (let i = 0; i < n; i++) { const y = 1 - (i + .5) / n * 2, rr = Math.sqrt(1 - y * y), a = i * g; P.push([Math.cos(a) * rr, y, Math.sin(a) * rr, r, ph]); } });
    let W = 0, S = 1, t = 0, kick = 0, run = false, last = 0;
    core.kick = () => { kick = 1; };
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; S = d; cv.width = W * d; cv.height = W * d; }
    function n3(x, y, z, k) { return Math.sin(x * 2.1 + k) * Math.cos(y * 1.7 - k * .8) * .55 + Math.sin(y * 2.9 + z * 1.3 + k * 1.3) * .3 + Math.cos(z * 3.3 - x * 1.1 + k * .6) * .25; }
    function draw() {
      if (!W) size(); if (!W) return;
      ctx.setTransform(S, 0, 0, S, 0, 0); ctx.clearRect(0, 0, W, W);
      const c = W / 2, R = W * .33, ay = t * .22, ax = Math.sin(t * .13) * .5 + .35;
      const sy = Math.sin(ay), cy = Math.cos(ay), sx = Math.sin(ax), cx = Math.cos(ax);
      const amp = .19 + kick * .12;
      for (let i = 0; i < P.length; i++) {
        const p = P[i], k = t * .55 + p[4];
        const d = p[3] * (1 + amp * n3(p[0] * 1.4, p[1] * 1.4, p[2] * 1.4, k));
        let x = p[0] * d, y = p[1] * d, z = p[2] * d;
        const x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
        const f = (z2 + 1.3) / 2.6; /* 0 back .. 1 front */
        const rim = Math.max(0, .45 - Math.abs(z2)) * 1.3; /* membrane edge glow */
        const a = Math.min(1, .12 + f * .5 + rim);
        const s = .7 + f * 1.1;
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
