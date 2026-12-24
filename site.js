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
    card.innerHTML = `<video src="previews/${c.loop}.mp4" poster="previews/${c.loop}.jpg" muted loop playsinline preload="none" aria-label="${c.title}"></video>` +
      (c.full ? `<button class="snd" aria-label="${c.title}, watch with sound"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg></button>` : '');
    if (c.full) card.lastChild.onclick = () => open(`<video src="${c.full}" controls autoplay playsinline></video>`, false);
    strip.append(card);
  }
}
const deck = $('.deck');
deck.innerHTML = Array.from({ length: COVERS }, (_, i) => `<button style="--i:${i - (COVERS - 1) / 2}" data-img="posts/cover-${i + 1}.jpg" aria-label="See cover ${i + 1} bigger"><img src="posts/cover-${i + 1}.jpg" alt="" loading="lazy"></button>`).join('');

document.querySelectorAll('[data-img]').forEach(b => { b.onclick = () => open(`<img src="${b.dataset.img}" alt="">`, false); });
document.querySelectorAll('[data-yt]').forEach(b => {
  b.onclick = () => open(`<iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1" title="YouTube video" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe>`, true);
});

/* With a mouse, hovering a YouTube one shows it playing, silent. YouTube is slow to start and covers the first few seconds
   with its own buttons, so both play out of sight while long form is close and a hover only reveals them */
if (mouse) {
  const long = $('#long'), tubes = []; // only the ones that are ready. A command before that breaks the player
  let close = false;
  const tell = (f, func, ...args) => f.contentWindow.postMessage(JSON.stringify({ event: 'command', func, args, id: 1, channel: 'widget' }), '*');
  const run = () => tubes.forEach(f => tell(f, close ? 'playVideo' : 'pauseVideo'));
  new IntersectionObserver(([e]) => { close = e.isIntersecting; run(); }, { rootMargin: '100% 0px' }).observe(long);
  new IntersectionObserver(([e], io) => {
    if (!e.isIntersecting) return;
    io.disconnect();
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
  }, { rootMargin: '150% 0px' }).observe(long);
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

/* ---------- only what's on screen plays, three at most ---------- */
const loops = [...document.querySelectorAll('main video')].filter(v => !(mouse && v.closest('[data-hover]'))), seen = new Map();
let over; // the one under the mouse always gets to play
function playback() {
  const middle = v => { const r = v.getBoundingClientRect(); return Math.abs(r.top + r.height / 2 - innerHeight / 2); };
  const live = player.open ? [] : loops.filter(v => seen.get(v) >= .5).sort((a, b) => (b === over) - (a === over) || middle(a) - middle(b)).slice(0, 3);
  loops.forEach(v => live.includes(v) ? v.paused && v.play().catch(() => {}) : v.pause());
}
const watch = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.intersectionRatio)); playback(); }, { threshold: [0, .25, .5, .75, 1] });
loops.forEach(v => {
  watch.observe(v);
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

/* the opening goes round, one card at a time. This runs with "Animation effects" off too */
const ring = [...document.querySelectorAll('.cards > *')];
let turn = 0;
const place = () => ring.forEach((c, i) => { const d = (i - turn + ring.length) % ring.length; c.dataset.at = d > 2 ? d - ring.length : d; });
place();
setInterval(() => { turn = (turn + 1) % ring.length; place(); }, 2800);

/* the headline lights up word by word, like a caption */
const words = document.querySelectorAll('h1 .w');
if (still) words[3].classList.add('hot');
else words.forEach((w, i) => setTimeout(() => { words.forEach(x => x.classList.remove('hot')); w.classList.add('hot'); }, 350 + i * 380));

new IntersectionObserver(([e]) => { $('.bar .btn').hidden = e.isIntersecting; }).observe($('#contact'));
