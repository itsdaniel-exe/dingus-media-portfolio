const $ = s => document.querySelector(s);
// "Animation effects" off in Windows sets this, and plenty of people have it off. It only stops the sliding, never the videos
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
// with a mouse, dexo, dingus and long form wait for a hover. Phones can't hover, so there everything plays on screen
const mouse = matchMedia('(hover:hover) and (pointer:fine)').matches;
const player = $('#player'), stage = player.querySelector('div');

/* ---------- build the rows from clips.js ---------- */
function open(html, yt) { stage.innerHTML = html; player.classList.toggle('yt', yt); player.showModal(); playback(); }

for (const [id, clips] of Object.entries(WORK)) {
  const strip = $(`[data-work=${id}]`);
  for (const c of clips) {
    const card = document.createElement('div');
    if (id !== 'clients') card.dataset.hover = '';
    card.innerHTML = `<video src="previews/${c.loop}.mp4" data-still="previews/${c.loop}.jpg" muted loop playsinline preload="none" aria-label="${c.title}"></video>` +
      (c.full ? `<button class="snd" aria-label="${c.title}, watch with sound"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg></button>` : '');
    if (c.full) card.lastChild.onclick = () => open(`<video src="${c.full}" controls autoplay playsinline></video>`, false);
    strip.append(card);
  }
}
const deck = $('.deck');
deck.innerHTML = Array.from({ length: COVERS }, (_, i) => `<button style="--i:${i - (COVERS - 1) / 2}" data-img="posts/cover-${i + 1}-big.jpg" aria-label="See cover ${i + 1} bigger"><img src="posts/cover-${i + 1}.jpg" alt="" loading="lazy"></button>`).join('');

document.querySelectorAll('[data-img]').forEach(b => { b.onclick = () => open(`<img src="${b.dataset.img}" alt="">`, false); });
document.querySelectorAll('[data-yt]').forEach(b => {
  b.onclick = () => open(`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1" title="YouTube video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`, true);
});

/* With a mouse, hovering a YouTube one shows it playing, silent. YouTube is slow to start and covers the first few seconds
   with its own buttons, so both play out of sight while long form is on screen and a hover only reveals them.
   Loading them stops the page for a moment, so that waits until you've stopped scrolling */
if (mouse) {
  const long = $('#long'), tubes = []; // only the ones that are ready. A command before that breaks the player
  let close = false, made = false;
  const tell = (f, func, ...args) => f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args, id: 1, channel: 'widget' }), '*');
  const run = () => tubes.forEach(f => tell(f, close ? 'playVideo' : 'pauseVideo'));
  new IntersectionObserver(([e]) => { close = e.isIntersecting; run(); load(); }).observe(long);
  const load = () => {
    if (made || !close) return;
    if (scrolling) return setTimeout(load, 150);
    made = true;
    document.querySelectorAll('[data-yt]').forEach(b => {
      const f = document.createElement('iframe');
      f.src = `https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&mute=1&controls=0&start=${b.dataset.start}&playsinline=1&enablejsapi=1&origin=${location.origin}`;
      f.allow = 'autoplay; encrypted-media';
      f.tabIndex = -1;
      const knock = setInterval(() => f.contentWindow?.postMessage('{"event":"listening","id":1,"channel":"widget"}', '*'), 250);
      addEventListener('message', e => {
        if (e.source !== f.contentWindow) return;
        if (/"event":"onReady"/.test(e.data)) { clearInterval(knock); tubes.push(f); run(); }
        if (/"playerState":1\b/.test(e.data)) { tell(f, 'unloadModule', 'captions'); f.classList.add('on'); }
        if (/"playerState":[02]\b/.test(e.data)) f.classList.remove('on');
      });
      b.append(f);
    });
  };
}

/* ---------- arrows move a row by one card ---------- */
document.querySelectorAll('.strip').forEach(box => {
  const row = box.parentElement;
  const nav = document.createElement('div');
  nav.className = 'arrows';
  nav.innerHTML = '<button aria-label="Back">←</button><button aria-label="Next">→</button>';
  const [back, next] = nav.children;
  const by = d => {
    const at = [...box.children].map(c => c.offsetLeft - box.children[0].offsetLeft);
    const to = d > 0 ? at.find(x => x > box.scrollLeft + 5) : at.findLast(x => x < box.scrollLeft - 5);
    box.scrollTo({ left: to ?? 0, behavior: still ? 'auto' : 'smooth' });
  };
  back.onclick = () => by(-1);
  next.onclick = () => by(1);
  const ends = () => { back.disabled = box.scrollLeft < 5; next.disabled = box.scrollLeft > box.scrollWidth - box.clientWidth - 5; };
  box.addEventListener('scroll', ends, { passive: true });
  addEventListener('resize', ends);
  row.querySelector('.copy').append(nav);
  ends();
});

/* the stills load a screen before you get to them. A whole section at once, so the cards off to the side are ready too */
const near = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  near.unobserve(e.target);
  e.target.querySelectorAll('[data-still]').forEach(v => { v.poster = v.dataset.still; });
}), { rootMargin: '100% 0px' });
document.querySelectorAll('main > section').forEach(s => near.observe(s));

/* ---------- only what's on screen plays, three at most, once the words and pictures are in.
   In the opening, the cards round the back wait their turn.
   Starting a video stops the page for a moment, so nothing starts until you've stopped scrolling ---------- */
const hover = v => mouse && v.closest('[data-hover]'), all = [...document.querySelectorAll('main video')], loops = all.filter(v => !hover(v)), seen = new Map();
let scrolling = 0;
addEventListener('scroll', () => {
  clearTimeout(scrolling);
  scrolling = setTimeout(() => { scrolling = 0; playback(); }, 120);
}, { passive: true });
let over; // the one under the mouse always gets to play
let ready = false;
const begin = () => { ready = true; playback(); };
addEventListener('load', begin);
setTimeout(begin, 4000); // so one stuck picture can't hold up the videos
function playback() {
  const middle = v => { const r = v.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); };
  const live = player.open || !ready ? [] : loops.filter(v => seen.get(v) >= .5 && Math.abs(v.dataset.at ?? 0) < 2).sort((a, b) => (b === over) - (a === over) || middle(a) - middle(b)).slice(0, 3);
  loops.forEach(v => { if (!live.includes(v)) v.pause(); else if (v.paused && !scrolling) v.play().catch(() => {}); });
  // the ones that wait for a hover get ready, so they move as soon as the mouse lands
  if (ready && !scrolling) all.forEach(v => { if (hover(v) && seen.get(v) >= .5) v.preload = 'auto'; });
}
const watch = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.intersectionRatio)); playback(); }, { threshold: [0, .25, .5, .75, 1] });
all.forEach(v => watch.observe(v));
loops.forEach(v => {
  (v.closest('.strip > *') || v).addEventListener('mouseenter', () => { over = v; playback(); });
});

if (mouse) document.querySelectorAll('[data-hover]').forEach(card => {
  const v = card.querySelector('video');
  card.onmouseenter = () => v.play().catch(() => {});
  card.onmouseleave = () => { v.pause(); v.currentTime = 0; };
});

player.querySelector('button').onclick = () => player.close();
player.onclick = e => { if (e.target === player) player.close(); };
player.onclose = () => { stage.innerHTML = ''; playback(); };

/* the walls: nine columns of four. Each column is there twice so the drift never shows a gap. data-pics says which wall/ pictures */
document.querySelectorAll('.wall').forEach(w => {
  const pics = w.dataset.pics === '1-23' ? Array.from({ length: 23 }, (_, i) => i + 1) : w.dataset.pics.split(',');
  w.innerHTML = '<div>' + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(c => '<span>' + [0, 1, 2, 3, 0, 1, 2, 3].map(n => `<img src="wall/${pics[(c * 4 + n) * 5 % pics.length]}.jpg" alt="">`).join('') + '</span>').join('') + '</div>';
});

/* the giant words: rows of the same text, twice as long as needed so the slide never shows a gap */
document.querySelectorAll('.words').forEach(w => {
  const rows = w.dataset.words.split('|');
  w.innerHTML = '<div>' + Array.from({ length: 10 }, (_, i) => `<span>${(rows[i % rows.length] + ' ').repeat(6)}</span>`).join('') + '</div>';
});

/* both only move while they're on screen */
const moving = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('still', !e.isIntersecting)));
document.querySelectorAll('.wall, .words').forEach(e => moving.observe(e));

/* the opening goes round, one card at a time. This runs with "Animation effects" off too */
const ring = [...document.querySelectorAll('.cards > *')];
let turn = 0;
const place = () => ring.forEach((c, i) => { const d = (i - turn + ring.length) % ring.length; c.dataset.at = d > 2 ? d - ring.length : d; });
place();
setInterval(() => { turn = (turn + 1) % ring.length; place(); playback(); }, 2800);

/* ---------- sound effects. Browsers keep a page silent until the first click or key press ---------- */
const SFX = {}, mute = $('.mute');
let ctx, soundOn = true, lastTick = 0;
try { soundOn = localStorage.sfx !== 'off'; } catch {}
const files = Promise.all(['tick', 'pop', 'swish'].map(async n => [n, await (await fetch(`sfx/${n}.wav`)).arrayBuffer()])).catch(() => []);
async function wake() {
  if (ctx) return;
  ctx = new AudioContext({ latencyHint: 'interactive' });
  for (const [n, data] of await files) SFX[n] = await ctx.decodeAudioData(data);
}
// a tiny random change in pitch stops repeats sounding like a machine
function sound(name, volume, rate = 1) {
  if (!soundOn || !SFX[name] || ctx.state !== 'running') return;
  const s = ctx.createBufferSource(), g = ctx.createGain();
  s.buffer = SFX[name];
  s.playbackRate.value = rate * (.97 + Math.random() * .06);
  g.gain.value = volume;
  s.connect(g).connect(ctx.destination);
  s.start();
}
const TOUCHY = 'a, button, .strip > div, .pod';
if (mouse) document.addEventListener('pointerover', e => {
  const el = e.target.closest(TOUCHY), card = el?.closest('.strip > div') || el;
  if (!el || card.contains(e.relatedTarget)) return;
  sound('tick', .22, 1 + [...card.parentElement.children].indexOf(card) * .07); // goes up a little along a row
});
const clicked = e => {
  const el = e.target.closest('a, button');
  if (!el || el === mute) return;
  if (el.closest('.arrows')) sound('swish', .3);
  else if (!el.closest('dialog')) sound('pop', .4);
};
document.addEventListener('click', async e => { await wake(); clicked(e); }, true);
document.addEventListener('keydown', wake, { once: true });
player.addEventListener('close', () => sound('pop', .3, .72));
// scrolling clicks past like a wheel, one notch every 110 pixels
let notch = 0;
addEventListener('scroll', () => {
  const n = Math.round(scrollY / 110), now = performance.now();
  if (n === notch) return;
  notch = n;
  if (now - lastTick > 45) { lastTick = now; sound('tick', .09, .8); }
}, { passive: true });
const showMute = () => mute.setAttribute('aria-pressed', soundOn);
mute.onclick = async () => {
  soundOn = !soundOn;
  try { localStorage.sfx = soundOn ? 'on' : 'off'; } catch {}
  showMute();
  await wake();
  sound('pop', .4);
};
showMute();

/* the headline lights up word by word, like a caption */
const words = document.querySelectorAll('h1 .w');
if (still) words[3].classList.add('hot');
else words.forEach((w, i) => setTimeout(() => { words.forEach(x => x.classList.remove('hot')); w.classList.add('hot'); }, 350 + i * 380));

new IntersectionObserver(([e]) => { $('.bar .btn').hidden = e.isIntersecting; }).observe($('#contact'));
