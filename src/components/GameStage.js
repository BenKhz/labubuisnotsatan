// The whole page is built around the <labubu-brawler> game. Promo art and
// story text come straight from the package, and page effects are driven by
// the CustomEvents the component dispatches.
import { HEROES, LEVELS, ENDING, FAKE_PALETTES, drawMonster } from 'labubu-brawler';

const game = document.getElementById('brawler');
const root = document.documentElement;
const $ = (id) => document.getElementById(id);
const STAGE_COLORS = ['#ff69b4', '#f08a2a', '#3dd6c0', '#ff3355'];

/* ------------------------------------------------------------ sprite art */

const sprites = [];

/** A tiny canvas that draws (and gently animates) a monster with the game's own renderer. */
function sprite(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  sprites.push({ ctx, w, h, draw });
  return c;
}

function animateSprites(t) {
  for (const s of sprites) {
    s.ctx.clearRect(0, 0, s.w, s.h);
    s.draw(s.ctx, t / 1000);
  }
  requestAnimationFrame(animateSprites);
}

/* ---------------------------------------------------------- page content */

function el(tag, cls, html) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html != null) n.innerHTML = html;
  return n;
}

// on phones, starting a game also goes fullscreen so the controls have room
const touch = matchMedia('(pointer: coarse)').matches;

function play(opts) {
  $('play').scrollIntoView({ behavior: 'smooth' });
  if (touch) game.toggleFullscreen(true);
  game.start(opts);
}

// Heroes: live sprites, stats and a "play as" button
HEROES.forEach((h, i) => {
  const card = el('article', 'hero-card');
  card.style.setProperty('--hero', h.m);
  card.appendChild(
    sprite(48, 48, (ctx, t) => {
      const hover = card.matches(':hover');
      const beat = Math.floor(t * 3 + i) % 2;
      drawMonster(ctx, 24, 44 - (hover && beat ? 2 : 0), 1, h, hover ? { armF: beat ? 7 : 0 } : { step: Math.sin(t * 2 + i) > 0.7 ? 1 : 0 });
    })
  );
  card.insertAdjacentHTML(
    'beforeend',
    `<h3>${h.name}</h3><p class="tag">${h.blurb}</p>
     <div class="bar">HP<i style="--v:${h.stats[0] * 100}%"></i></div>
     <div class="bar">SPD<i style="--v:${h.stats[1] * 100}%"></i></div>
     <div class="bar">POW<i style="--v:${h.stats[2] * 100}%"></i></div>
     <p class="special">Special<b>${h.specialName}</b></p>
     <button class="play-as">Play as ${h.name}</button>`
  );
  card.querySelector('.play-as').onclick = (e) => {
    e.stopPropagation();
    play({ character: h.id });
  };
  card.onclick = () => play({ character: h.id });
  $('heroGrid').appendChild(card);
});

// Story: the title-card text from each stage, plus a spoiler-guarded ending
LEVELS.forEach((L, i) => {
  const card = el('article', 'story-card');
  card.style.setProperty('--c', STAGE_COLORS[i]);
  card.innerHTML = `<span class="num">STAGE ${i + 1}</span><h3>${L.name}</h3>${L.card.map((p) => `<p>${p}</p>`).join('')}`;
  const go = el('button', 'ghost go', `Play stage ${i + 1}`);
  go.onclick = () => play({ level: i + 1 });
  card.appendChild(go);
  $('storyGrid').appendChild(card);
});
const end = el('details', 'story-end', `<summary>★ SPOILER: HOW IT ENDS ★</summary>${ENDING.flat().map((p) => `<p>${p}</p>`).join('')}`);
$('storyGrid').after(end);

// Rogues gallery
const ROGUES = [
  ['grunt', 'GRUNT', 'Punches, or sweeps your feet. Jump the sweep!'],
  ['thrower', 'THROWER', 'Hurls mystery boxes straight or in a lob.'],
  ['hopper', 'HOPPER', 'Small, fast, pounces from across the lane.'],
  ['guard', 'GUARD', 'Cardboard shield. Break it with a finisher, rush or special.'],
  ['heavy', 'HEAVY', 'Shrugs off hits. Watch for the ground slam.'],
  ['boss', 'THE COUNTERFEITER', 'Top hat, monocle, big lies. Charges when angry.'],
];
for (const [type, name, blurb] of ROGUES) {
  const big = type === 'heavy' || type === 'boss';
  const card = el('article', 'rogue');
  card.appendChild(
    sprite(48, 48, (ctx, t) =>
      drawMonster(ctx, 24, 46, -1, FAKE_PALETTES[type], { fake: 1, hat: type === 'boss', s: big ? 1.15 : 1, step: Math.sin(t * 3 + name.length) > 0.6 ? 1 : 0 })
    )
  );
  card.insertAdjacentHTML('beforeend', `<h3>${name}</h3><p>${blurb}</p>`);
  $('rogueGrid').appendChild(card);
}
const engine = el('article', 'rogue boss', `<h3>THE RUMOR ENGINE</h3><p>A screen-filling horned machine built to make the rumor look real. Break the claws, shoot the horns, then hit the core. Stage 4.</p>`);
engine.prepend(
  sprite(96, 48, (ctx, t) => {
    // a little silhouette teaser: glowing eyes in the dark
    ctx.fillStyle = '#2a1e2e';
    ctx.fillRect(30, 6, 66, 42);
    ctx.fillRect(20, 0, 8, 10);
    ctx.fillRect(84, 0, 8, 10);
    ctx.fillStyle = Math.floor(t * 2) % 2 ? '#ff3355' : '#c0203a';
    ctx.fillRect(40, 16, 12, 6);
    ctx.fillRect(60, 16, 12, 6);
    ctx.fillStyle = '#e8c94a';
    for (let i = 0; i < 6; i++) ctx.fillRect(38 + i * 6, 30, 3, 3);
    ctx.fillStyle = '#1a0810';
    ctx.fillRect(10, 26, 16, 14);
    ctx.fillStyle = '#e8c94a';
    ctx.fillRect(8, 24, 4, 18);
  })
);
$('rogueGrid').appendChild(engine);

requestAnimationFrame(animateSprites);

/* ------------------------------------------------------------- effects */

function flash(color, ms = 250) {
  const f = $('pageFlash');
  f.style.background = color;
  f.classList.remove('on');
  void f.offsetWidth;
  f.classList.add('on');
  clearTimeout(flash.t);
  flash.t = setTimeout(() => f.classList.remove('on'), ms);
}

function banner(text, ms = 2200) {
  const b = $('pageBanner');
  b.textContent = text;
  b.classList.remove('on');
  void b.offsetWidth;
  b.classList.add('on');
  clearTimeout(banner.t);
  banner.t = setTimeout(() => b.classList.remove('on'), ms);
}

function bump(node, cls = 'shake') {
  node.classList.remove(cls);
  void node.offsetWidth;
  node.classList.add(cls);
}

/** Pixel squares bursting out of the game cabinet. */
function burst(count = 14, colors = ['#ff69b4', '#ffd84a', '#8fe0b8', '#8fb6f2', '#8b5cf6']) {
  const r = $('cabinet').getBoundingClientRect();
  if (r.bottom < 0 || r.top > innerHeight) return;
  for (let i = 0; i < count; i++) {
    const p = el('i', 'pixel');
    p.style.left = r.left + r.width * (0.15 + Math.random() * 0.7) + 'px';
    p.style.top = r.top + r.height * (0.3 + Math.random() * 0.4) + 'px';
    p.style.background = colors[i % colors.length];
    p.style.setProperty('--dx', (Math.random() * 2 - 1) * 280 + 'px');
    p.style.setProperty('--dy', (Math.random() * 2 - 1.2) * 220 + 'px');
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1100);
  }
}

const chip = (t) => ($('stageChip').textContent = t);

/* -------------------------------------------------------------- events */

game.addEventListener('state-change', (e) => {
  root.dataset.gameState = e.detail.state;
  if (e.detail.state === 'title') {
    delete root.dataset.stage;
    delete root.dataset.alert;
    chip('PRESS START');
  } else if (e.detail.state === 'select') chip('CHOOSE YOUR MONSTER');
  else if (e.detail.state === 'paused') chip('PAUSED');
});

game.addEventListener('story-card', (e) => {
  if (e.detail.level == null) root.dataset.stage = 'end';
});

game.addEventListener('level-start', (e) => {
  root.dataset.stage = e.detail.level;
  chip(`STAGE ${e.detail.level} · ${e.detail.name}`);
  banner(e.detail.name);
});

game.addEventListener('resume', () => chip(`STAGE ${root.dataset.stage}`));

game.addEventListener('wave-start', (e) => {
  if (!e.detail.boss) return;
  root.dataset.alert = 'boss';
  banner('BOSS INCOMING');
});
game.addEventListener('wave-clear', () => delete root.dataset.alert);

game.addEventListener('enemy-defeated', (e) => {
  burst(e.detail.type === 'boss' ? 60 : 10);
  if (e.detail.type === 'boss') {
    delete root.dataset.alert;
    banner('COUNTERFEITER DOWN!');
  }
});

game.addEventListener('combo', (e) => {
  const pop = $('comboPop');
  pop.textContent = `${e.detail.hits} HIT COMBO!`;
  bump(pop, 'pop');
});

game.addEventListener('player-hit', (e) => {
  flash('rgba(255, 30, 60, 0.35)');
  if (e.detail.damage >= 14) bump($('cabinet'));
});

game.addEventListener('player-heal', () => flash('rgba(80, 255, 160, 0.25)'));

game.addEventListener('player-special', () => {
  flash('rgba(255, 230, 107, 0.45)', 400);
  root.classList.add('joy-glow');
  setTimeout(() => root.classList.remove('joy-glow'), 700);
});

game.addEventListener('life-lost', () => flash('rgba(0, 0, 0, 0.6)', 600));

game.addEventListener('level-complete', () => {
  burst(30);
  banner('STAGE CLEAR!');
});

game.addEventListener('wave-start', (e) => {
  if (e.detail.level === 4) root.dataset.alert = 'boss';
});
game.addEventListener('level-start', (e) => {
  if (e.detail.level === 4) root.dataset.alert = 'boss';
  else delete root.dataset.alert;
});

game.addEventListener('boss-part-destroyed', (e) => {
  bump(document.body);
  burst(20, ['#ffd84a', '#ff3355', '#ffffff']);
  if (e.detail.part === 'core') delete root.dataset.alert;
});

game.addEventListener('boss-phase', () => {
  bump(document.body);
  banner('CORE EXPOSED!');
});

game.addEventListener('game-over', () => {
  delete root.dataset.alert;
  chip('GAME OVER');
  banner('THE RUMOR WINS... FOR NOW');
});

game.addEventListener('game-win', () => {
  root.dataset.stage = 'win';
  chip('NOT SATAN. JUST MIGHTY.');
  banner('NOT SATAN. JUST MIGHTY.', 4000);
  for (let i = 0; i < 5; i++) setTimeout(() => burst(40), i * 350);
});

/* ------------------------------------------------------------ controls */

$('btnStart').onclick = () => play();
$('btnBoss').onclick = () => play({ level: 4 });
$('btnFull').onclick = () => game.toggleFullscreen(true);
$('btnMute').onclick = (e) => {
  game.muted = !game.muted;
  e.currentTarget.textContent = game.muted ? 'Unmute' : 'Mute';
};
