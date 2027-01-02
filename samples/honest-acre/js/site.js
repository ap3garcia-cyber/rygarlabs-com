{
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* header + menu */
const top = $('#top'), menuBtn = $('#menuBtn');
const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    const open = top.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  $$('#nav a').forEach(a => a.addEventListener('click', () => { top.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); }));
}
$$('.yr').forEach(e => e.textContent = new Date().getFullYear());

/* reveal on scroll */
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }) : null;
$$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));

/* season-aware content */
const ic = {
  salt: '<path d="M24 6v36M8.4 15l31.2 18M8.4 33l31.2-18"/><path d="M19 9l5 4 5-4M19 39l5-4 5 4"/>',
  plow: '<path d="M14 30V18h12l6 8h6v4"/><path d="M4 22l6 2v12l-6 2z"/><path d="M10 30h30"/><circle cx="18" cy="35" r="4"/><circle cx="34" cy="35" r="4"/>',
  seed: '<path d="M24 42V24"/><path d="M24 26c-9 0-13-6-13-14 8 0 13 5 13 14zM24 22c0-8 5-13 13-13 0 8-4 13-13 13z"/><path d="M12 42h24"/>',
  mulch: '<path d="M5 38c4-12 10-18 19-18s15 6 19 18z"/><path d="M14 30h3M22 27h3M30 31h3M19 34h3"/>',
  mow: '<path d="M8 30h22l4-10h6"/><path d="M12 30v-6h14v6"/><circle cx="12" cy="35" r="4"/><circle cx="30" cy="35" r="4"/><path d="M6 42h36"/>',
  shears: '<circle cx="13" cy="35" r="5"/><circle cx="25" cy="38" r="5"/><path d="M16 31L38 9M22 34l16-20"/>',
  fall: '<path d="M24 6l4 8 8-3-3 8 8 4-8 4 3 8-8-3-4 8-4-8-8 3 3-8-8-4 8-4-3-8 8 3z"/><path d="M24 22v20"/>',
  gutter: '<path d="M6 22L24 8l18 14"/><path d="M8 24h34v5H8z"/><path d="M38 29v9"/>'
};
const svg = k => `<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[k]}</svg>`;
const seasons = {
  winter: null, // default markup
  spring: { pill: '<b>Spring is here</b> · aeration, overseeding &amp; cleanups', pi: 'seed', img: 'img/brick.webp', alt: 'Green lawn and trimmed beds at a brick home', tag: 'Early-season cut',
    h: 'Wake your lawn up right.', p: 'Aerate, overseed and clean up the beds now, and your lawn comes in thicker and greener all summer long.',
    li: [['seed', 'Aerating &amp; overseeding'], ['mulch', 'Spring bed cleanup &amp; fresh mulch']], cta: 'Book spring service', call: 'Call {P}' },
  summer: { pill: '<b>Mowing season</b> · weekly cuts with stripes', pi: 'mow', img: 'img/hero.webp', alt: 'Striped lawn in front of a white and blue home', tag: 'Fresh stripes',
    h: 'Stripes the whole street notices.', p: 'Weekly or every-other-week mowing with trimming and edging every visit. You enjoy the yard; we keep it sharp.',
    li: [['mow', 'Weekly or bi-weekly mowing'], ['shears', 'Trimming, edging &amp; shrub shaping']], cta: 'Start weekly mowing', call: 'Call {P}' },
  fall: { pill: '<b>Fall cleanup</b> · leaves gone, beds ready', pi: 'fall', img: 'img/manor.webp', alt: 'Wide green lawn with clipped shrubs', tag: 'Ready for winter',
    h: 'Leaves down? We\'ll handle it.', p: 'Leaf removal, bed cleanup and gutter cleaning, so your yard and home are ready before the first freeze.',
    li: [['fall', 'Leaf removal &amp; fall cleanup'], ['gutter', 'Gutter cleaning']], cta: 'Book a fall cleanup', call: 'Call {P}' }
};
const m = new Date().getMonth() + 1;
const key = m >= 3 && m <= 5 ? 'spring' : m >= 6 && m <= 8 ? 'summer' : m >= 9 && m <= 11 ? 'fall' : 'winter';
const S = seasons[key];
if (S && $('#season')) {
  const phone = ($('.phone') || {}).textContent || '(270) 555-0142';
  $('#pill').innerHTML = svg(S.pi) + `<span>${S.pill}</span>`;
  const img = $('#seasonImg'); img.src = S.img; img.alt = S.alt;
  $('#seasonTag').textContent = S.tag;
  $('#seasonH').textContent = S.h;
  $('#seasonP').textContent = S.p;
  $('#seasonList').innerHTML = S.li.map(([k, t]) => `<li>${svg(k)}${t}</li>`).join('');
  $('#seasonCta').textContent = S.cta;
  const call = $('.season .btn-line'); if (call) call.textContent = S.call.replace('{P}', phone.trim());
}

/* before / after */
const ba = $('#ba');
if (ba) {
  const r = $('input', ba);
  const set = v => ba.style.setProperty('--x', v + '%');
  r.addEventListener('input', () => set(r.value));
  // gentle intro sweep
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const o = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return; o.disconnect();
      let t0 = null; const run = t => { t0 ??= t; const k = Math.min((t - t0) / 1600, 1); const v = 50 + Math.sin(k * Math.PI * 2) * 22 * (1 - k); set(v); r.value = v; if (k < 1) requestAnimationFrame(run); };
      requestAnimationFrame(run);
    }, { threshold: .6 });
    o.observe(ba);
  }
}

/* gallery */
const strip = $('#strip');
if (strip) {
  const step = d => { const f = $('figure', strip); strip.scrollBy({ left: d * ((f ? f.offsetWidth : 300) + 16), behavior: 'smooth' }); };
  $('#gPrev').addEventListener('click', () => step(-1));
  $('#gNext').addEventListener('click', () => step(1));
  strip.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); step(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); } });
}

/* quote stepper */
const form = $('#qform');
if (form) {
  const steps = $$('.step', form), bars = $$('.steps i', form), err = $('#qerr');
  const back = $('#qBack'), next = $('#qNext'), send = $('#qSend');
  let i = 0;
  const show = n => {
    i = n;
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    bars.forEach((b, k) => b.classList.toggle('on', k <= i));
    back.hidden = i === 0; next.hidden = i === steps.length - 1; send.hidden = i !== steps.length - 1;
    err.textContent = '';
  };
  const check = n => {
    if (n === 0 && !$$('.chip input:checked', form).length) return 'Pick at least one service.';
    if (n === 1 && !$('input[name="property-type"]:checked', form)) return 'Choose home, business or HOA.';
    if (n === 2) {
      if (!$('#nm').value.trim()) return 'Please add your name.';
      if ($('#ph').value.replace(/\D/g, '').length < 10) return 'Please add a phone number we can reach you at.';
    }
    return '';
  };
  const go = d => {
    if (d > 0) { const e = check(i); if (e) { err.textContent = e; return; } }
    show(i + d);
    const top = form.closest('.qcard').getBoundingClientRect().top;
    if (top < 0) scrollTo({ top: scrollY + top - 90, behavior: 'smooth' });
  };
  next.addEventListener('click', () => go(1));
  back.addEventListener('click', () => go(-1));
  form.addEventListener('submit', e => {
    for (let n = 0; n < steps.length; n++) { const m = check(n); if (m) { e.preventDefault(); show(n); err.textContent = m; return; } }
    $('#svcField').value = $$('.chip input:checked', form).map(c => c.value).join(', ');
    e.preventDefault(); form.innerHTML='<p class=\"demo-sent\" role=\"status\">On a real site, this would be on the owner\u2019s phone already. This is a sample, so nothing was sent.</p>';
  });
  // preselect from links
  const q = new URLSearchParams(location.search);
  const pre = q.get('s'); if (pre) { const c = $(`.chip input[data-slug="${CSS.escape(pre)}"]`, form); if (c) c.checked = true; }
  const setType = t => { const r = $(`input[name="property-type"][value^="${t}"]`, form); if (r) r.checked = true; };
  const t = q.get('t'); if (t) setType(t === 'business' ? 'Business' : 'Home');
  $$('.path[data-type]').forEach(a => a.addEventListener('click', e => {
    e.preventDefault(); setType(a.dataset.type);
    $('#quote').scrollIntoView({ behavior: 'smooth' });
  }));
}
}
