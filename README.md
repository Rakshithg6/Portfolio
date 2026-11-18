# Rakshith G — Portfolio

A dark, terminal-styled developer portfolio. Pure HTML, CSS, and vanilla JavaScript — no build step, no dependencies.

## Files

| File                        | Purpose                                    |
|-----------------------------|--------------------------------------------|
| `index.html`                | Markup / page structure                    |
| `style.css`                 | All styling (dark terminal theme)          |
| `script.js`                 | Content data + interactions                |
| `Rakshith_G_Resume.pdf`     | Resume served by the "download resume" button |
| `Rakshith_G_Resume.docx`    | Older Word copy (unused by the site)        |
| `assets/`                   | Profile photo + company logos              |

## Run it

Open `index.html` in a browser:

```powershell
start index.html
```

## Sections

Hero · About · Skills · Experience · Projects · **Coding Profiles** · Certifications & Achievements · Contact

## Editing content

Almost everything lives at the top of **`script.js`**:

| Array         | What it controls                                             |
|---------------|--------------------------------------------------------------|
| `SKILLS`      | Grouped tech stack. Add `slug` to a skill for a brand icon.  |
| `EXPERIENCE`  | Roles, dates, bullets. `domain` pulls a live company logo.   |
| `PROJECTS`    | Projects, descriptions, stack chips, icons.                  |
| `PROFILES`    | Coding-platform cards (GitHub, TUF).                         |
| `ROLES`       | The typing effect words in the hero.                         |

Contact links and the hero copy are in `index.html`.

**Cal.com booking:** `CAL_URL` near the top of `script.js` holds the public profile link (`https://cal.com/rakshith-g-wkofxm`). The "schedule-a-call" hero button and the contact card open an inline Cal.com calendar (month view, dark theme) inside the page; the embed script loads from `app.cal.com` on first click only. The `15 min` / `30 min` buttons in the booking bar switch events by their slug (`data-cal-event` in `index.html`) — add or remove one there to match your Cal.com event types. Leave `CAL_URL` empty to hide the booking UI.

### Icons

- **Tech / skills / stack** — official logos from `https://cdn.simpleicons.org/<slug>`. Append a color when the brand color is too dark for the theme, e.g. `github/ffffff`, `express/ffffff`, `django/44B78B`.
- **Company logos** — local files in `assets/` (EY, Param Foundation, Excentrix). Set `logo: 'assets/...'` on an experience entry, or `domain: 'example.com'` to pull a live favicon; otherwise a colored monogram tile is shown. Never looks broken.
- **UI icons** (nav, section headers, projects) — inline SVG, no network needed.

**Note:** skill/coding icons load from a CDN, so they need an internet connection to display.

## ⚠️ Placeholders to replace

- **Project links** — the `repo` constant points every project's "code"/"details" link at your GitHub profile. Update per-project once repos exist.
- **LinkedIn URL** — currently `linkedin.com/in/Rakshith_G` (guessed from the resume).
- **EY dates** — currently `Mar 2026 – Oct 2026` (from the resume); verify.

## Deploying

Static — drop the folder onto GitHub Pages, Netlify, Vercel, or any static host.

## Notes

- Fully responsive (slide-in mobile nav, stacked layouts)
- Respects `prefers-reduced-motion`
- Scroll-reveal animations, animated stat counters, live typing effect
