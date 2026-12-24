// The only file to edit when adding, removing or reordering work.
//
//   title  read out by screen readers, not shown on the page
//   loop   short silent clip that plays on the page (previews/NAME.mp4 + previews/NAME.jpg)
//   full   optional: the whole video, opens with sound. Leave it out if it has a song or film audio in it.
//
// Make a loop and its still. The first frame is the thumbnail, so start it on the best one:
//   ffmpeg -ss 0 -t 12 -i original.mp4 -an -vf "scale=720:-2,fps=30" -crf 26 -maxrate 1600k -bufsize 2400k -pix_fmt yuv420p -movflags +faststart previews/NAME.mp4
//   ffmpeg -i previews/NAME.mp4 -frames:v 1 previews/NAME.jpg
//
// Don't move anything in videos/. My CVs link to those files.

const WORK = {
  clients: [
    { title: "Film story for cinema2see", loop: "c2s6", full: "videos/movie-review/c2s6.mp4" },
    { title: "Football recap", loop: "nfl", full: "videos/nfl/NFL-E2.mp4" },
    { title: "Comics explainer for comic_cops", loop: "comic", full: "videos/comics/incursion.mp4" },
    { title: "Reggae festival promo for OneSound Unification", loop: "onesound", full: "videos/concert-promo/osu-short.mp4" },
    { title: "Second film story for cinema2see", loop: "c2s7", full: "videos/movie-review/c2s7.mp4" },
  ],
  dexo: [
    { title: "The edit", loop: "theedit" },
    { title: "Show it", loop: "showit" },
    { title: "Hooks that make you wait", loop: "hooks", full: "videos/own/hooks.mp4" },
    { title: "Safe zones", loop: "safezones", full: "videos/own/safe-zones.mp4" },
    { title: "One more tweak", loop: "onemore" },
  ],
  dingus: [
    { title: "Caption mistakes, in cut paper", loop: "paper" },
    { title: "La La Land as a horror trailer", loop: "lalaland" },
    { title: "Four things killing your reels", loop: "fourthings" },
    { title: "Songs by vibe", loop: "songs" },
    { title: "Fix your first frame, on old tape", loop: "vhs" },
  ],
};

// posts/cover-1.jpg to cover-7.jpg in the row, cover-1-big.jpg and so on when one is opened
const COVERS = 7;
