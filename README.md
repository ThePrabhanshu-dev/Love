# Love ♥

A small, scroll-driven "surprise" website — the original romantic project from
[`ThePrabhanshu-dev`](https://github.com/ThePrabhanshu-dev), now rebuilt with a
theme switcher and five extra interactive features. The same code base also
powers the friendship edition in
[`ThePrabhanshu-dev/Love-For-Friend`](https://github.com/ThePrabhanshu-dev/Love-For-Friend).

Twelve screens, all in one page:

1. **Landing** — greeting and the "open" button that starts the music
2. **Message** — a personal note
3. **Gift envelope** — a sealed letter you have to scratch open
4. **Gallery** — six photo cards with captions
5. **Moments in time** — a draggable scrubber through the memories
6. **Timeline** — chapters of your shared story
7. **Reasons** — cards explaining why they matter to you
8. **Secret message** — locked until the right password is typed
9. **Photo wall** — the visitor can pin their own photos
10. **Live stats** — timer, visits, distance between two cities, share button
11. **Question** — a yes/no question with a response
12. **Final** — the big reveal, with confetti hearts

## Quick start

Everything is static — no build step, no dependencies.

```bash
# just open it
open index.html      # macOS
start index.html     # Windows
```

To publish it:

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create Love --public --source . --push
gh api --method POST repos/<owner>/<repo>/pages \
  -f source[branch]=main -f source[path]=/     # enable GitHub Pages
```

Then share `https://<owner>.github.io/<repo>/`.

## Customising it

You never need to touch `index.html` or `style.css` for text or images.

| What | Where |
| --- | --- |
| All wording (both variants) | `script.js` → `WORDS` |
| Which wording is used | `script.js` → `CONFIG.variant` |
| Music file and volume | `script.js` → `CONFIG.music` |
| Default colour theme | `script.js` → `CONFIG.theme` |
| Colours, fonts, spacing | `style.css` → `:root` variables |
| Photos | `images/image1.jpg` … `image6.jpg` |

### Switching between friendship and romance

`script.js` has two complete word sets. Change one line:

```js
const CONFIG = {
  variant: "love",   // "friend" or "love"
  ...
};
```

- `"friend"` → warm, platonic wording ("Hey My Best Friend", "Reasons I'm Grateful For You")
- `"love"` → romantic wording ("Hey My Love", "Reasons I Love You")

### Colour themes 🎨

The page ships with **8 colour themes**. The recipient picks one with the
palette button (🎨) in the top-left corner, and the choice is remembered on
their device.

| Theme | ID | Look |
| --- | --- | --- |
| Rose | `rose` | warm wine + blush (default) |
| Crimson | `crimson` | deep red |
| Green | `emerald` | forest green |
| Blue | `ocean` | ocean blue |
| Yellow | `amber` | golden amber |
| Violet | `violet` | purple |
| Coral | `coral` | sunset orange |
| Teal | `teal` | teal green |

To change the **default** theme, edit one line in `script.js`:

```js
const CONFIG = {
  variant: "love",
  theme: "rose",   // rose | crimson | emerald | ocean | amber | violet | coral | teal
  ...
};
```

The selected theme is saved in `localStorage` under the key `love-theme`
and restored before the page paints, so there is no colour flash on reload.

Each theme is a block of CSS variables in `style.css`:

```css
html[data-theme="ocean"]{
  --wine:#1b4f8a;
  --rose:#8fc0e8;
  ...
}
```

So adding a brand-new theme is just: add the block to `style.css`, add an entry
to the `THEMES` array in `script.js`, and it shows up in the switcher
automatically.

### Swapping the photos

Drop your own images into `images/` and either name them `image1.jpg` …
`image6.jpg`, or point the `src` in `WORDS.<variant>.gallery.photos` at your
filenames. If an image is missing or fails to load, the built-in heart
placeholder is shown instead — the layout never breaks.

### Swapping the music

Put your audio file in `music/` and update `CONFIG.music.src`:

```js
music: {
  src: "music/romanticMusic.wav",
  volume: 0.5
}
```

MP3, M4A and WAV all work in modern browsers. If the file cannot be loaded the
page shows a small message instead of failing silently.

## New features 🎁

Five extra interactive bits live in `features.js` + `features.css` and work in
**both** repositories. They are theme-aware (they follow whichever of the 8
colours the visitor picked) and they degrade gracefully — if a section is
removed from the HTML, the matching feature simply turns itself off.

| # | Feature | Where | How it works |
| --- | --- | --- | --- |
| 1 | **Scratch-to-reveal gift envelope** | Sealed envelope screen | Tap the envelope to open it, then drag across the foil with your finger/mouse. The canvas underneath is revealed as you scratch, and the message pops out with a confetti burst once ~42% of the foil is gone. |
| 2 | **"Moments in time" scrubber** | Drag the timeline | Drag the heart along the line (or use the ← → arrow keys) to scrub through every photo, with the caption and the progress bar following along. |
| 3 | **Password-protected secret message** | Locked card | The message stays blurred until the right password is typed. The password lives in `script.js` → `CONFIG.secret.password`. A wrong guess shakes the card. |
| 4 | **Guest photo wall** | Polaroid grid | The visitor can add their own photos. Each upload is downscaled to a small JPEG in a canvas and stored in `localStorage`, so the wall survives a reload without any server. Photos can be captioned and removed again. |
| 5 | **Live stats + distance counter + share** | Stats screen | A live "time on this page" timer, a visit counter, a count of pinned memories, a great-circle distance calculator between two cities (with an animated dot on the line) and a share button that uses the Web Share API and falls back to copying the link. |

### Changing the secret password

```js
const CONFIG = {
  ...
  secret: {
    password: "love"   // <- change this
  }
};
```

### Where the feature data is stored

Everything stays on the visitor's own device, in `localStorage`:

| Key | What it holds |
| --- | --- |
| `love-love-wall` | the pinned photos (as small base64 JPEGs) |
| `love-love-visits` | how many times the page was opened |
| `love-theme` | the chosen colour theme |

The `love-` prefix changes with the variant (`love-love-` for the romantic
repo), so the two sites never mix up each other's data.

### Feature files

| File | Purpose |
| --- | --- |
| `features.css` | all styling for the five features (uses the same CSS variables as `style.css`) |
| `features.js` | all behaviour for the five features (self-contained, no dependencies) |

## Notes

- Music starts only after a user gesture (browser autoplay rules) and can be
  paused/muted with the two buttons in the corner.
- `prefers-reduced-motion` is respected, and interactive elements have visible
  focus rings.
- All text is inserted with `textContent` (no `innerHTML`), so quotes in your
  copy can never break the page.

## Licence

MIT — see [LICENSE](./LICENSE). Original design concept by
[ThePrabhanshu-dev](https://github.com/ThePrabhanshu-dev).
