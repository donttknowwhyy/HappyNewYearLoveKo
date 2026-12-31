// To add music: put an MP3 in this folder and write its name here, e.g. 'song.mp3'
const MUSIC_FILE = '';

const $ = s => document.querySelector(s);
const rand = (a, b) => a + Math.random() * (b - a);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Flowers drawn with SVG ---------- */
// A ring of n petals around the point (50,45)
const ring = (n, rx, ry, dist, color, turn = 0) =>
  Array.from({length: n}, (_, i) =>
    `<ellipse cx="50" cy="${45 - dist}" rx="${rx}" ry="${ry}" fill="${color}" stroke="#d98ba5" stroke-width=".6" transform="rotate(${i * 360 / n + turn} 50 45)"/>`).join('');
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

const heads = {
  daisy: () => ring(14, 5, 17, 18, '#fff') + dot(50, 45, 10, '#f6c453'),
  pinkDaisy: () => ring(14, 5, 17, 18, '#F8BBD0') + dot(50, 45, 10, '#f6c453'),
  peony: () => ring(8, 15, 17, 17, '#F8BBD0') + ring(7, 12, 13, 11, '#EFA6BC', 20) + ring(5, 8, 10, 6, '#FFD6E7') + dot(50, 45, 5, '#e58aa8'),
  sunflower: () => ring(14, 7, 18, 20, '#f9d66b') + ring(14, 5, 13, 15, '#fbe49a', 13) + dot(50, 45, 13, '#8a5a3b'),
  tulip: () => `<path d="M28 25Q28 70 50 70T72 25L61 40 50 18 39 40Z" fill="#EFA6BC"/><path d="M50 18Q30 45 50 70Q70 45 50 18" fill="#F8BBD0"/>`,
  rose: () => ring(6, 16, 15, 15, '#EFA6BC') + ring(5, 11, 11, 8, '#e58aa8', 30) + dot(50, 45, 11, '#d9728f') + `<path d="M43 45a7 7 0 1 1 8 7a5 5 0 1 1 1-9" fill="none" stroke="#FFD6E7" stroke-width="2"/>`,
  blossom: () => ring(5, 12, 16, 15, '#FFD6E7') + dot(50, 45, 6, '#e58aa8'),
  breath: () => [[30,30],[50,18],[70,32],[40,48],[62,52],[50,36]].map(([x, y]) =>
    `<path d="M50 80L${x} ${y}" stroke="#9CB59A"/>` + dot(x, y, 7, '#fff') + dot(x, y, 2, '#F8BBD0')).join(''),
  wild: () => ring(6, 8, 13, 13, '#E6D5F7') + dot(50, 45, 7, '#f6c453')
};
const flower = type =>
  `<svg viewBox="0 0 100 150" aria-hidden="true"><path d="M50 60Q44 105 50 150" stroke="#9CB59A" stroke-width="4" fill="none"/><path d="M48 115Q20 112 18 88Q45 90 48 115M49 130Q76 128 82 103Q55 105 49 130" fill="#9CB59A"/>${heads[type]()}</svg>`;

/* ---------- Scattered gardens ---------- */
const types = Object.keys(heads);
document.querySelectorAll('.garden').forEach(garden => {
  const count = innerWidth < 600 ? 12 : 26;
  for (let i = 0; i < count; i++) {
    const f = document.createElement('div');
    const w = rand(55, 115);
    f.className = 'flora';
    f.innerHTML = flower(types[(i * 4 + Math.floor(rand(0, 2))) % types.length]);
    f.style.cssText = `width:${w}px;left:calc(${i / count * 100 + rand(-3, 3)}% - 25px);bottom:${rand(-60, -10)}px;animation-delay:-${rand(0, 6)}s`;
    garden.prepend(f);
  }
});

/* ---------- Letter corner flowers ---------- */
[['peony','left:-32px;top:-40px'],['blossom','right:-28px;top:-30px'],['daisy','left:-30px;bottom:-45px'],['rose','right:-30px;bottom:-45px']]
  .forEach(([type, pos]) => $('.letter').insertAdjacentHTML('beforeend', `<div class="deco" style="${pos}">${flower(type)}</div>`));

/* ---------- Pick a flower ---------- */
[['daisy','Daisy','For the happiness you bring into my life.'],
 ['peony','Peony','For the beautiful love I hope we continue growing.'],
 ['sunflower','Sunflower','Because you make even my cloudy days brighter.'],
 ['tulip','Tulip','For every little moment I want to share with you.'],
 ['rose','Rose','A reminder that I will keep choosing you.']]
.forEach(([type, name, text]) => {
  const b = document.createElement('button');
  b.className = 'card';
  b.innerHTML = flower(type) + name;
  b.onclick = () => {
    $('#popFlower').innerHTML = flower(type);
    $('#popName').textContent = name;
    $('#popText').textContent = text;
    $('#popup').showModal();
    const r = b.getBoundingClientRect();
    for (let i = 0; i < 9; i++) heart(r.left + rand(0, r.width), r.top + rand(0, r.height));
  };
  $('#bouquet').append(b);
});

/* ---------- Wishes ---------- */
[['🌷','More dates and little adventures.'],['🤗','More hugs and laughter.'],['📷','More memories to look back on.'],['🕊️','More patience and understanding.'],
 ['🌱','More growth, individually and together.'],['🌼','More reasons to smile.'],['🌅','More sunsets and beautiful days.'],['💞','More years of choosing each other.']]
.forEach(([icon, text]) => $('#wishList').insertAdjacentHTML('beforeend', `<li><b>${icon}</b>${text}</li>`));

/* ---------- Petals, sparkles, hearts ---------- */
function add(cls, text, css, life) {
  if (calm) return;
  const e = document.createElement('span');
  e.className = cls;
  e.textContent = text;
  e.style.cssText = css;
  $('#sky').append(e);
  setTimeout(() => e.remove(), life);
}
function heart(x, y) { add('love', '♥', `left:${x}px;top:${y}px`, 1200); }
setInterval(() => {
  if (document.hidden) return;
  add('petal', '', `left:${rand(-5, 100)}%;animation-duration:${rand(7, 12)}s;scale:${rand(.6, 1.2)}`, 12000);
  add('spark', '✦', `left:${rand(0, 100)}%;top:${rand(0, 100)}%`, 3000);
}, 700);
addEventListener('click', e => { if (e.clientX) heart(e.clientX - 6, e.clientY - 12); });

/* ---------- Envelope ---------- */
$('#open').onclick = () => {
  $('#open').disabled = true;
  $('.envelope').classList.add('opening');
  setTimeout(() => {
    $('#intro').classList.add('gone');
    document.body.classList.remove('locked');
    document.body.classList.add('opened');
  }, calm ? 0 : 1800);
};

/* ---------- Letter fades in line by line ---------- */
const seen = new IntersectionObserver(entries => {
  if (!entries[0].isIntersecting) return;
  document.querySelectorAll('.letter p').forEach((p, i) => setTimeout(() => p.classList.add('show'), i * 700));
  seen.disconnect();
}, {threshold: .1});
seen.observe($('.letter'));

/* ---------- Countdown to midnight, January 1, 2027 ---------- */
function tick() {
  const left = new Date(2027, 0, 1) - Date.now();
  const s = Math.floor(left / 1000);
  $('#countdown').textContent = left > 0
    ? `${Math.floor(s / 86400)}d ${Math.floor(s / 3600) % 24}h ${Math.floor(s / 60) % 60}m ${s % 60}s until our new year ♡`
    : 'It\u2019s 2027, and I still choose you ♡';
}
tick();
setInterval(tick, 1000);

/* ---------- Music (never autoplays) ---------- */
if (MUSIC_FILE) {
  const song = new Audio(MUSIC_FILE), btn = $('#music');
  song.loop = true;
  btn.hidden = false;
  btn.onclick = () => song.paused ? song.play() : song.pause();
  song.onplay = () => btn.textContent = '❚❚ Pause music';
  song.onpause = () => btn.textContent = '♫ Play music';
}
