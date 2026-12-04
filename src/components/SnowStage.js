// Holiday page: the <snowed-earth> game plus a few page controls driven by
// the CustomEvents it dispatches. ?room=CODE joins a friend's online room.
import 'snowed-earth';

const game = document.getElementById('snow');
const $ = (id) => document.getElementById(id);
const chip = $('snowChip');
const touch = matchMedia('(pointer: coarse)').matches;

// The element reads `room` right after it connects (on a timeout), so setting it
// here, synchronously after the import, is early enough.
const room = new URLSearchParams(location.search).get('room');
if (room) game.setAttribute('room', room.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8));

/* --------------------------------------------------------------- buttons */

function focusGame() {
  $('play').scrollIntoView({ behavior: 'smooth' });
  if (touch) game.toggleFullscreen(true);
  game.focus({ preventScroll: true });
}

$('btnStart').addEventListener('click', () => {
  focusGame();
  game.start({ players: ['human', 'cpu'] });
});

$('btnHost').addEventListener('click', async () => {
  focusGame();
  chip.textContent = 'CONNECTING…';
  try {
    await game.host();
  } catch (e) {
    chip.textContent = 'COULD NOT GO ONLINE';
  }
});

$('btnFull').addEventListener('click', () => game.toggleFullscreen());

$('btnMute').addEventListener('click', (e) => {
  game.muted = !game.muted;
  e.currentTarget.textContent = game.muted ? 'Unmute' : 'Mute';
});

const inviteLink = (code) => `${location.origin}${location.pathname}?room=${code}`;

$('btnCopy').addEventListener('click', async (e) => {
  const code = game.roomCode;
  if (!code) return;
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(inviteLink(code));
    btn.textContent = 'Copied!';
  } catch {
    btn.textContent = inviteLink(code);
  }
  setTimeout(() => (btn.textContent = 'Copy invite link'), 2000);
});

/* ------------------------------------------------------- game -> page UI */

function showRoom(code) {
  $('roomShare').classList.toggle('on', !!code);
  $('roomCode').textContent = code || '';
}

game.addEventListener('net-status', (e) => {
  const { status, code } = e.detail;
  if (status === 'hosting' || status === 'joined') {
    showRoom(code);
    chip.textContent = status === 'hosting' ? 'HOSTING · SHARE THE CODE' : 'JOINED · WAITING FOR HOST';
  } else if (status === 'connecting') {
    chip.textContent = 'CONNECTING…';
  } else {
    showRoom(null);
    chip.textContent = status === 'host-left' ? 'HOST LEFT' : status === 'room-full' ? 'ROOM FULL' : status === 'match-in-progress' ? 'MATCH IN PROGRESS' : 'PRESS START';
  }
});

game.addEventListener('net-error', (e) => (chip.textContent = (e.detail.message || 'NETWORK ERROR').toUpperCase()));
game.addEventListener('round-start', (e) => (chip.textContent = `ROUND ${e.detail.round ?? game.round}`));
game.addEventListener('turn-start', (e) => {
  const w = e.detail.wind ?? game.wind;
  chip.textContent = `${(e.detail.name || 'CRITTER').toUpperCase()} · WIND ${w > 0 ? '→' : w < 0 ? '←' : '·'} ${Math.abs(Math.round(w))}`;
});
game.addEventListener('match-end', (e) => (chip.textContent = e.detail.name ? `${e.detail.name.toUpperCase()} WINS!` : 'DRAW!'));

/* ------------------------------------------------------------- snowfall */

const flakes = $('flakes');
for (let i = 0; i < 40; i++) {
  const f = document.createElement('i');
  const size = 2 + Math.floor(Math.random() * 3) * 2;
  f.style.left = `${Math.random() * 100}%`;
  f.style.width = f.style.height = `${size}px`;
  f.style.setProperty('--dx', `${(Math.random() - 0.5) * 120}px`);
  f.style.animationDuration = `${8 + Math.random() * 10}s`;
  f.style.animationDelay = `${-Math.random() * 18}s`;
  flakes.appendChild(f);
}
