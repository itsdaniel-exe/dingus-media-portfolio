// Renders the sections/clips defined in clips.js into #main.
// You should not need to touch this file to add or change clips —
// edit clips.js instead.

function clipCard(section, clip) {
  const video = document.createElement("video");
  video.controls = true;
  video.preload = "metadata";
  video.src = `videos/${section.key}/${clip.file}`;
  if (clip.poster) video.poster = `posters/${section.key}/${clip.poster}`;

  const label = document.createElement("span");
  label.className = "label";
  label.textContent = clip.title;

  const tc = document.createElement("span");
  tc.className = "tc";
  tc.textContent = clip.duration;

  const bar = document.createElement("div");
  bar.className = "bar";
  bar.append(label, tc);

  const card = document.createElement("div");
  card.className = "clip";
  card.append(video, bar);
  return card;
}

function emptyCard(message) {
  const div = document.createElement("div");
  div.className = "empty-state";
  div.textContent = message || "New clips coming soon.";
  return div;
}

function renderSection(section) {
  const el = document.createElement("section");
  el.className = "niche";

  const heading = document.createElement("div");
  heading.className = "heading";
  const h2 = document.createElement("h2");
  h2.textContent = section.title;
  heading.append(h2);
  if (section.bonus) {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = "Bonus";
    heading.append(badge);
  }

  const count = document.createElement("span");
  count.className = "count mono";
  const n = section.clips.length;
  count.textContent = n === 1 ? "01 CLIP" : `${String(n).padStart(2, "0")} CLIPS`;

  const head = document.createElement("div");
  head.className = "niche-head";
  head.append(heading, count);

  const sub = document.createElement("p");
  sub.className = "sub";
  sub.textContent = section.sub;

  const grid = document.createElement("div");
  grid.className = "grid";
  if (section.clips.length === 0) {
    grid.append(emptyCard(section.emptyMessage));
  } else {
    for (const clip of section.clips) grid.append(clipCard(section, clip));
  }

  el.append(head, sub, grid);
  return el;
}

const main = document.getElementById("main");
for (const section of SECTIONS) {
  main.append(renderSection(section));
}
