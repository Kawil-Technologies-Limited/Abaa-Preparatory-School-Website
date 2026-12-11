# ABAA Preparatory School website

The website of ABAA Preparatory School, Buloba, Wakiso: https://abaapreparatory.sc.ug
Built and maintained by Kawil Technologies Limited.

It is plain **HTML, CSS and JavaScript**. There is no build step and nothing to install
apart from VS Code and Git. Netlify publishes the `site/` folder exactly as it is,
about a minute after every push to `main`.

## Edit the website

1. **Pull** first: click the sync arrows in VS Code's status bar.
2. **Edit** a file in `site/` and save (Ctrl+S).
3. **Preview**: click **Go Live** in the status bar (Live Server extension). The site opens at
   http://127.0.0.1:5500 and reloads on every save. Press F12 → phone icon to check phone sizes.
4. **Commit**: Source Control (Ctrl+Shift+G) → type what changed → **Commit**.
5. **Push**: **Sync Changes**. Netlify shows *Published* about a minute later.

Bigger changes: make a branch, push it and open a pull request. Netlify posts a Deploy Preview link
to check before merging.

## Where things are

| File or folder | What it holds |
| --- | --- |
| `site/*.html` | One file per page. Edit words, sections and photos directly. |
| `site/news.html` | News stories, top story, upcoming event dates |
| `site/gallery.html` | Gallery photos, one short block per photo |
| `site/about.html` | Staff directory, one block per person |
| `site/assets/images/` | Photos (`gallery/`, `staff/`, …), logos, sharing images |
| `site/css/`, `site/js/` | Design and interactive parts (developers) |
| `site/404.html` | "Page not found" page |
| `site/sitemap.xml`, `site/robots.txt` | Page list for search engines (add new pages here) |
| `netlify.toml` | Netlify publishing, security headers, caching, redirects |
| `docs/CHANGELOG.md` | What changed in each version |
| `docs/icons.html` | The icons the site can show (open it in the browser) |

Every editable list has a **HOW TO** note in the HTML, just above it: gallery photos, news stories,
event dates and staff cards. Copy a block, paste it, change the words. Counts, captions, the gallery
collage and "View more" buttons update by themselves.

## School facts that appear on every page

The header, menu, footer and Google data repeat on every page. Change them everywhere with
**Find and Replace in Files** (Ctrl+Shift+H), one way of writing at a time:

| Fact | Search for |
| --- | --- |
| Main phone | `+256 726 557 356`, `+256726557356`, `256726557356` |
| Second phone | `+256 740 909 198`, `+256740909198` |
| Email | `info@abaapreparatory.sc.ug` |
| Office hours | `7:30 am`, `5:00 pm`, `07:30`, `17:00` |
| Next term | `Term 1 2027`, `Mon 1 Feb`, `1 February 2027`, `30 April 2027`, `2027-02-01` (countdown) |

## Photos

- Resize to about 1600 px wide (staff: 400 × 400 px), compress at https://squoosh.app to under 400 KB.
- File names in lowercase with hyphens, no spaces: `sports-day-2027-01.jpg`. Netlify is case-sensitive.
- Give a replacement photo a new file name; browsers keep old photos for up to a day.

**Still to add before going live** — these school photos are used by the pages but are not in the
repository yet. Copy them from the current website's files into the same folders:

```
site/assets/images/activities/  about-hero.jpg  computing-1.jpg  cookery-1.jpg  dance.png  music-1.jpg  sport-1.jpg
site/assets/images/gallery/     gallery-1.jpg  school-block.jpg  school-lab.jpg  school-libriary.jpg  sport-ground.jpg
site/assets/images/program/     program-1.jpg  program-2.jpg  program-3.jpg
site/assets/images/promise/     promise-1.jpg  promise-2.jpg  promise-3.jpg  promise-4.jpg
site/assets/images/testimonial/ testimonial-3.jpg … testimonial-7.jpg
site/assets/images/             apply-qrcode.jpeg  carousel-1.jpg
```

Until then those places show the ABAA placeholder picture.

## Icons

The site loads a small Font Awesome 6.5.1 set (see `docs/icons.html`). For an icon that isn't in it,
change that page's icon stylesheet from `assets/vendor/fontawesome.min.css` to
`assets/vendor/fontawesome-full/css/all.min.css` (every free icon, larger download).

## Hosting

- **Netlify** publishes `site/` (settings in `netlify.toml`). Every pull request gets a Deploy Preview.
  To undo a bad change: Netlify → Deploys → pick the last good deploy → **Publish deploy**.
- **Cloudflare** holds the DNS. Records for the website must be **DNS only** (grey cloud):
  `@` → CNAME `apex-loadbalancer.netlify.com` (or A `75.2.60.5`), `www` → CNAME `<project>.netlify.app`.
  Keep the email (MX/TXT) records unchanged.

The full team guide (setup, recipes, going live, troubleshooting) is shared separately by
Kawil Technologies Limited.
