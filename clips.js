// ============================================================================
// DINGUS MEDIA — PORTFOLIO CONTENT CONFIG
// ============================================================================
// This is the only file you need to edit to add, remove, or reorder clips.
// The layout (index.html / style.css / site.js) never needs to change.
//
// HOW TO ADD A CLIP
// 1. Compress your video for the web first — don't drop a raw export in here.
//    With ffmpeg installed, a good starting command is:
//      ffmpeg -i input.mp4 -vf "scale='min(1080,iw)':-2" -c:v libx264 -preset medium -crf 26 -pix_fmt yuv420p -c:a aac -b:a 128k -movflags +faststart output.mp4
//    That keeps 9:16 clips well under GitHub's 100MB per-file limit.
// 2. Put the compressed .mp4 in the matching videos/<section>/ folder.
// 3. (Optional but recommended) grab a poster thumbnail so the card doesn't
//    show a black box before playback:
//      ffmpeg -ss 1 -i output.mp4 -frames:v 1 -vf "scale='min(640,iw)':-2" -q:v 4 poster.jpg
//    Put it in the matching posters/<section>/ folder.
// 4. Add an entry to the matching section's `clips` array below:
//      { title: "Clip 03", duration: "0:24", file: "e4mc9.mp4", poster: "e4mc9.jpg" }
//    `duration` is just a label shown on the card — type whatever's accurate
//    (e.g. "0:24" for 24 seconds, "1:12" for a minute twelve).
//    `poster` is optional — omit it if you skipped step 3.
//
// HOW TO REMOVE A CLIP
// Delete its entry from the array (and its files from videos/ + posters/ if
// you want to clean up). You don't have to delete the entry AND the file at
// the same time — an entry pointing at a missing file just won't render.
//
// HOW TO REORDER
// Clips render in the order they appear in each array. Sections render in
// the order they appear in SECTIONS below.
//
// EMPTY SECTIONS
// A section with an empty `clips` array (see "podcasts" below) automatically
// shows a placeholder card instead of an empty gallery — set `emptyMessage`
// to control what it says.
// ============================================================================

const SECTIONS = [
  {
    key: "movie-clipping",
    title: "Movie Clipping",
    sub: "Short-form cuts pulled from film content for repost / clip accounts.",
    clips: [
      { title: "Clip 01", duration: "0:31", file: "e4mc1.mp4", poster: "e4mc1.jpg" },
      { title: "Clip 02", duration: "0:15", file: "e4mc3.mp4", poster: "e4mc3.jpg" },
      { title: "Clip 03", duration: "1:38", file: "e4mc5.mp4", poster: "e4mc5.jpg" },
    ],
  },
  {
    key: "movie-review",
    title: "Movie Review Edits",
    sub: "Narration-driven review cuts, paced for Reels/Shorts retention.",
    clips: [
      { title: "Clip 01", duration: "0:21", file: "c2s6.mp4", poster: "c2s6.jpg" },
      { title: "Clip 02", duration: "0:31", file: "c2s7.mp4", poster: "c2s7.jpg" },
    ],
  },
  {
    key: "nfl",
    title: "Sports Highlights — NFL",
    sub: "Fast-cut highlight/recap edits built for sports accounts.",
    clips: [
      { title: "Episode 02", duration: "1:01", file: "NFL-E2.mp4", poster: "NFL-E2.jpg" },
      { title: "Episode 03", duration: "1:07", file: "NFL-E3.mp4", poster: "NFL-E3.jpg" },
      { title: "Episode 04", duration: "1:11", file: "NFL-E4.mp4", poster: "NFL-E4.jpg" },
    ],
  },
  {
    key: "podcasts",
    title: "Podcast Edits",
    sub: "Long-form podcast footage cut into a punchy, shareable segment.",
    clips: [
      // Empty for now — the one podcast source file on hand is a corrupted
      // partial transfer that won't decode past a few seconds. Re-transfer
      // it from the original source, compress it (see instructions above),
      // and add an entry here once you've got a usable file.
    ],
    emptyMessage: "New podcast edit coming soon — check back shortly.",
  },
  {
    key: "concert-promo",
    title: "Concert / Event Promo",
    sub: "Event promo cut from raw festival footage.",
    bonus: true,
    clips: [
      { title: "Promo Cut", duration: "0:41", file: "osu-short.mp4", poster: "osu-short.jpg" },
    ],
  },
];
