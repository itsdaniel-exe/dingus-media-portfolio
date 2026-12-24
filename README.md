# Dexo + Dingus portfolio

Static site, no build step.

- `clips.js`: the file to edit to add, remove or reorder work. Instructions are inside.
- `index.html`: all the words, and the two YouTube links. Colours are at the top of `style.css`.
- `/#posts`, `/#type`, `/#long`, `/#dexo`, `/#dingus` and `/#covers` on the end of the link jump to that part.
- `previews/`: short silent clips that play on the page. `hero1` to `hero3` are the opening. `videos/`: the full reels, with sound.
- `posts/`: the magazine and textured posts, and the reel covers. `textures.jpg` is the hello world sheet with the rows spaced to fit 4:5.
- With a mouse, dexo, dingus and long form play on hover, and client work always plays the one under the mouse. On a phone they play when they're on screen. Videos play even if "Animation effects" is off in Windows.
- `sfx/`: the hover, select and arrow sounds, cut from my Pixabay click, pop and whoosh. Volumes are in `site.js`.
- `wall/`: 23 small stills for the walls behind the opening, dexo, dingus and the two doors. `data-pics` in `index.html` says which ones. The giant words behind the other sections are `data-words`.
- `edit/`: only `share.jpg` (the link preview picture) is used. The rest is from the old opening.

Don't move or rename anything in `videos/`. My CVs link to those files.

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

