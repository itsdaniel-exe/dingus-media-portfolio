# Dingus Media — Portfolio Site

Static site, no build step, no framework. Three files matter:

- `index.html` — page structure, header copy. You'll rarely touch this.
- `style.css` — visual design. You'll rarely touch this either.
- `clips.js` — **the file you edit** to add/remove/reorder clips. Fully
  commented with step-by-step instructions inline.

Videos live in `videos/<section>/`, poster thumbnails in `posters/<section>/`.
`clips.js` just points at filenames in those folders.

## Adding a clip (short version)

1. Compress the export (see the command in `clips.js`) — never drop a raw
   Premiere/CapCut export straight in, they're 10-20x too big for the web.
2. Drop the compressed `.mp4` in `videos/<section>/`.
3. Optionally grab a poster frame (command also in `clips.js`) into
   `posters/<section>/`.
4. Add one entry to the matching array in `clips.js`.

No HTML editing required for any of that.

## Deploying (GitHub Pages, free)

From inside this `dingus-media-site` folder:

```bash
git init
git add .
git commit -m "Initial portfolio site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then in the repo's GitHub Settings → Pages, set the source to the `main`
branch, root folder. It'll be live at
`https://<your-username>.github.io/<repo-name>/` a minute or two later.

## Known gaps to fix later

- **Podcast Edits is empty.** The only podcast source file on hand
  (`podcasts/founder podcast (1).mp4` in the raw footage folder) is a
  corrupted partial transfer — it won't decode past a few seconds. Re-pull it
  from wherever the original recording lives, then follow "Adding a clip"
  above.
- Clip durations in `clips.js` are read off the source files at the time this
  was built — if you re-cut or trim a clip, update the `duration` label to
  match.
