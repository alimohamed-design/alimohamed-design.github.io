const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const make = (tag, props) => Object.assign(document.createElement(tag), props);

const slug = p => p.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, '');

/* ---------- lightbox ---------- */
const box = $('.box');
let project, index = 0;
function show(i) {
  index = (i + project.images.length) % project.images.length;
  box.querySelector('img').src = project.images[index];
  box.querySelector('img').alt = `${project.title} ${index + 1}`;
  $('.num').textContent = `${index + 1} / ${project.images.length}`;
  $('.name').textContent = project.title;
}
function open(p) { project = p; show(0); box.showModal(); }
$('.x').onclick = () => box.close();
$('.l').onclick = () => show(index - 1);
$('.r').onclick = () => show(index + 1);
box.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(index - 1);
  if (e.key === 'ArrowRight') show(index + 1);
});
let touchX = null;
box.addEventListener('touchstart', e => touchX = e.touches[0].clientX, { passive: true });
box.addEventListener('touchend', e => {
  const d = e.changedTouches[0].clientX - touchX;
  if (Math.abs(d) > 50) show(index + (d < 0 ? 1 : -1));
});

/* ---------- home slider ---------- */
const featured = PROJECTS.slice(0, 6);
const slides = featured.map(p => {
  const slide = make('div', { className: 'slide' });
  const main = make('img', { className: 'main', alt: p.title });
  main.onload = () => fit(main);
  main.src = p.images[0];
  slide.append(make('img', { className: 'blur', src: p.cover, alt: '' }), main);
  $('.slides').append(slide);
  return slide;
});
// fill the screen only when that would crop very little, so headlines stay readable
function fit(img) {
  const home = $('[data-name=home]');
  if (!home.clientWidth || !img.naturalWidth) return;
  const ratio = (img.naturalWidth / img.naturalHeight) / (home.clientWidth / home.clientHeight);
  img.classList.toggle('fill', ratio > .85 && ratio < 1.18);
}
addEventListener('resize', () => $$('.slide .main').forEach(fit));

let at = 0, timer;
function go(i) {
  at = (i + slides.length) % slides.length;
  slides.forEach((s, n) => s.classList.toggle('on', n === at));
  $('.caption h1').textContent = featured[at].title;
  $('.counter').textContent = `${at + 1} / ${slides.length}`;
  clearTimeout(timer);
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setTimeout(() => go(at + 1), 5000);
}
$('.arrows .prev').onclick = () => go(at - 1);
$('.arrows .next').onclick = () => go(at + 1);
$('.view').onclick = () => location.hash = 'p-' + slug(featured[at]);
go(0);

/* ---------- gallery ---------- */
const tiles = PROJECTS.map(p => {
  const tile = make('button', { className: 'tile' });
  tile.append(make('img', { src: p.images[0], alt: p.title, loading: 'lazy' }), make('span', { textContent: p.title }));
  if (p.cat !== 'Advertising') tile.firstChild.style.objectPosition = 'center';
  if (p.pos) tile.firstChild.style.objectPosition = p.pos;
  tile.onclick = () => location.hash = 'p-' + slug(p);
  $('.grid').append(tile);
  return tile;
});
const cats = ['All', ...new Set(PROJECTS.map(p => p.cat))];
const filters = cats.map(cat => {
  const b = make('button', { textContent: cat });
  b.onclick = () => filter(cat);
  $('.filters').append(b);
  return b;
});
function filter(cat) {
  filters.forEach(b => b.classList.toggle('on', b.textContent === cat));
  $('[data-name=work] h2').textContent = cat === 'All' ? 'Portfolio' : cat;
  tiles.forEach((t, i) => t.style.display = cat === 'All' || PROJECTS[i].cat === cat ? '' : 'none');
}
filter('All');

/* ---------- case study pages ---------- */
const seen = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); }
}), { threshold: .05 });

// justified rows: every picture keeps its own shape, nothing is cropped
function size(img) {
  const ratio = img.naturalWidth / img.naturalHeight;
  const height = innerWidth < 760 ? 230 : 360;
  const cell = img.parentElement;
  cell.style.flex = `${ratio} 1 ${ratio * height}px`;
  cell.style.maxWidth = ratio > 1.2 ? '100%' : `${ratio * height * 1.35}px`;
}

function renderCase(index) {
  const p = PROJECTS[index];
  const c = caseFor(p);
  const page = $('[data-name=case]');
  const total = c.sections.reduce((n, s) => n + s.images.length, 0);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const fan = c.hero.length > 1;

  page.innerHTML = `
    <a class="back" href="#work">← Portfolio</a>
    <header class="case-hero ${fan ? '' : 'single'}">
      <div>
        <p class="tag">Case study · ${p.cat}</p>
        <h2>${p.title}</h2>
        <p class="lead">${c.lead}</p>
        <dl><div><dt>Designer</dt><dd>Ali Mohamed</dd></div><div><dt>Pieces shown</dt><dd>${total}</dd></div>${c.where ? `<div><dt>Client location</dt><dd>${c.where}</dd></div>` : ''}</dl>
      </div>
      <div class="${fan ? 'fan' : 'hero-shot'}">${c.hero.map(src => `<img src="${src}" alt="">`).join('')}</div>
    </header>
    ${c.sections.map((s, n) => `
      <article class="series">
        <div class="series-head"><b>${String(n + 1).padStart(2, '0')}</b><div><p class="tag">${s.kind}</p><h3>${s.title}</h3></div><p class="about">${s.text}${s.rtl ? '<small>Reads right to left</small>' : ''}</p></div>
        <div class="strip" ${s.rtl ? 'dir="rtl"' : ''}></div>
      </article>`).join('')}
    <div class="case-end"><p class="tag">Next project</p><h3><a href="#p-${slug(next)}">${next.title} →</a></h3></div>`;

  page.querySelectorAll('.series').forEach((article, n) => {
    const s = c.sections[n];
    article.querySelector('.strip').append(...s.images.map((src, i) => {
      const cell = make('button', {});
      const img = make('img', { alt: `${s.title} ${i + 1}` });
      img.onload = () => size(img);
      img.src = src;
      cell.append(img);
      cell.onclick = () => { open({ title: `${p.title} · ${s.title}`, images: s.images }); show(i); };
      return cell;
    }));
    seen.observe(article);
  });
}

/* ---------- pages ---------- */
function route() {
  const hash = location.hash.slice(1);
  const index = hash.startsWith('p-') ? PROJECTS.findIndex(p => slug(p) === hash.slice(2)) : -1;
  const page = index >= 0 ? 'case' : $(`.page[data-name="${hash}"]`) && hash !== 'case' ? hash : 'home';
  if (index >= 0) renderCase(index);
  if (box.open) box.close();
  $$('.page').forEach(s => s.classList.toggle('on', s.dataset.name === page));
  $$('.right a').forEach(a => a.classList.toggle('on', a.dataset.page === (page === 'case' ? 'work' : page)));
  scrollTo(0, 0);
  if (page === 'home') $$('.slide .main').forEach(fit);
}
addEventListener('hashchange', route);
route();
