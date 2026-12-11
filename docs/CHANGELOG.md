# ABAA Preparatory School website — change log

## v2.7.0 — Phase 7: final checks, plain HTML, Netlify (11 Dec 2026)
- **Plain HTML, no build step.** The pages in `site/` are now edited directly in VS Code. The Python
  build tools are removed. Netlify publishes `site/` as it is (`netlify.toml`).
  - Gallery: each photo is a short block (album, photo, caption, date, alt text). The page adds the
    caption, album chip, counts and collage layout itself, and hides albums with no photos.
  - Staff directory: each person is a readable block. Counts, search words and "Name to be added"
    placeholders are worked out by the page.
  - News: "HOW TO add a story / a date" notes in the file. Counts and "Show more" were already automatic.
  - CSS/JS no longer carry `?v=` version numbers; Netlify's caching shows edits straight away.
- **Netlify settings** (`netlify.toml`): publish `site/`, security headers, a year's caching for fonts,
  a day for photos, and 301 redirects from old addresses without `.html`.
- **New 404 page**: "Page not found" with links to the six most visited pages. It works for missing
  addresses at any depth (`<base href="/">`).
- **Fixes from the final check**
  - Accessibility: FAQ answers that are closed can no longer be reached with the Tab key (Programmes,
    Admissions, Contact); logo links now name the visible text; Activities counter colours and
    Programmes tab labels meet contrast rules; button types and roles added; validator-clean HTML.
  - SEO: homepage title shortened to 58 characters; the homepage heading has full text for search
    engines and screen readers; app manifest no longer mentions Day Care.
- **Team tools**: VS Code recommends Live Server and previews `site/` like Netlify;
  `docs/icons.html` lists the icons the site can show; the full Font Awesome set is included as a
  fallback (`assets/vendor/fontawesome-full/`).

## v2.6.0 — Phase 6: Photo Gallery (11 Dec 2026)
- **New page: `gallery.html`** — about 7 phone screens long.
  - **Album tabs:** "All photos" comes first, then Classroom, Nursery, Sports, Music & Arts, Clubs,
    Events and Campus.
    - Each tab shows how many photos it has.
    - A maroon highlight slides to the chosen tab.
    - Arrow keys move between tabs.
    - On phones and smaller laptops the tabs sit in a 4 × 2 grid of icons.
  - **Collage instead of a square grid:** big, wide, tall and small tiles fit together in blocks of 7,
    so the edges are always even, on every album and every screen size.
    - Computers and tablets use 4 columns; phones use 2.
    - Switching album makes the photos glide to their new places.
    - Hovering a photo brings it forward and dims the rest.
  - **View more photos:** 14 photos show at first on computers, 7 on phones.
    - Each tap of "View more photos" opens the next rows, with a progress bar and
      "Showing 14 of 39 photos".
    - "Show fewer" folds them again.
  - **Full-screen viewer:** tap any photo, then swipe or use the arrow keys through the whole album,
    including rows not opened yet. Each photo has a caption, album and date. When you close the viewer,
    the page opens up to the photo you stopped on.
  - **Direct links to an album:** `gallery.html#sports`, `#events`, `#campus` and so on.
    - Home's photo row, the Sports Day and Music buttons on Activities, About's "See More Photos"
      and the Graduation story on News now open the matching album.
  - **Videos:** 4 TikTok videos, plus links to TikTok, Instagram, Facebook and YouTube.
    These replace the social wall that was on the old News page.
  - **Share a Photo:** parents can send photos from school events on WhatsApp.
  - **Photos (39):**
    - 13 are the school's own photos already on the website (Sports Day, graduation, computer lessons,
      cookery, music, school building, library, sports grounds and more).
    - 13 are stock placeholders.
    - 13 are "Photo coming soon" tiles.
    - All of them are listed in `abaa-src/gallery.py`, one line each.
  - Without JavaScript, every photo still shows in a plain grid.
- **Other pages:**
  - "Photo Gallery" appears in "Keep exploring" on Activities and News.
  - The sitemap includes the gallery.
  - The old Isotope gallery styles were removed from `style.css`.
- **Lighthouse (phone):** Performance 100, Accessibility 100, SEO 100.
- **Still in Phase 6:** a privacy page and a restyled 404 page.


## v2.5.0 — Phase 5: Activities + News & Events (11 Dec 2026)
- **News & Events** is about 11 phone screens long (was about 23).
  - **Top Story:** Term 1 2027 enrolment, with a countdown, "Apply Now" and "What to bring".
  - **Latest News & Stories:** 9 stories, newest first, in an even grid: 3 across on computers,
    2 on tablets, and compact rows on phones (photo left, text right).
    - Filter chips (All, Academic, Sports, Admissions, Community) show counts.
    - The first 6 stories show, and "Show more stories" opens the rest.
    - A link such as `news.html#graduation` opens and scrolls to that story, even if it is folded.
    - Stories from TikTok have a "Watch on TikTok" link.
    - Every card has a WhatsApp share button.
  - **Removed or merged stories:**
    - "Baby Class": the school has no Baby Class.
    - "Christmas Concert 2026": out of date.
    - "PLE 2024": merged into the Graduation story.
  - **Upcoming Events:** the confirmed dates (Term 1 opens Mon 1 Feb, ends Fri 30 Apr) sit beside
    "The school year at a glance", which lists the usual events of each term (moved here from
    Activities).
  - **Get School News:** a single card offering the WhatsApp list or email sign-up, plus social icons.
  - **Removed:**
    - The social media wall, which repeated the homepage.
    - The news archive.
  - Isotope is no longer loaded on News. Its layout is plain CSS now, so the page is lighter.
- **Activities** is about 15 phone screens long (was about 20).
  - The term-by-term events calendar moved to News & Events. A short "What's on" card links to it.
  - Repeated text is trimmed: the second paragraphs on Sports Day, Music, Piano, Cookery and
    Swimming, and the "as seen on our TikTok/Instagram" lines.
  - **Wording fixes:**
    - Class names: Baby Class is now K.1 and Nursery 3 is now K.3.
    - Swimming levels: K.1–K.2 and K.3–P.2.
    - Swimming pool: no longer described as heated.
    - The Instagram handle is corrected.
    - The "most comprehensive in Wakiso" claim is removed.
  - **On phones:**
    - The 12 activities show 4 per row; on computers they show 6 per row.
    - Sports Day events and swimming levels sit 2 per row.
    - Photo headers are shorter.
    - The Computer Lab, Arts and Faith cards put the icon beside the title.
  - One photo that no longer exists on Unsplash was replaced.
- **Shared:** an element with the `hidden` attribute now always stays hidden.
- **To confirm with the school:**
  - The ICT & Science Exhibition, Garden Harvest Day, Swimming Gala and Sports Day 2026 stories.
    They have no source link, so check the details and add real photos.

## v2.4.0 — Phase 4: Admissions + Contact (11 Dec 2026)
- **Admissions** is about 16 phone screens long (was about 27). It is now the one place for:
  who can apply, how to enrol, documents, fees and payment, transport, the 2027 calendar and the
  application form.
  - **How to Enrol** keeps its 6-step design on computers. On phones it becomes a compact numbered
    timeline with the same gold-to-maroon line.
  - **Required Documents** keeps the tick-as-you-go checklist and progress bar, in tighter rows,
    2 per row on computers. Tips sit in a small card beside the list.
  - **Who Can Apply:** 4 cards (Nursery, Lower Primary, Upper Primary, Transfers). Creche, Baby Class
    and After School are removed.
  - **Fees:** 3 tabs (Nursery K.1–K.3, P.1–P.4, P.5–P.7), using the existing amounts. A card beside
    them covers extra costs: registration, uniform, boarding and the bus.
  - **How to pay** (SchoolPay, bank or cash, payment plans and bursaries) is at #pay.
  - **Calendar:** 2027, with Term 1 (Mon 1 Feb – Fri 30 Apr) and a countdown. Terms 2 and 3 say
    "Dates to be announced".
  - **Application form:** two columns, with a Day or Boarding choice, classes K.1–P.7 only, and the
    correct Instagram handle. On phones, short fields sit in pairs. It still opens WhatsApp,
    addressed to the office.
  - **FAQ:** 6 questions.
  - **Removed:** "Find Us", because the map is on Contact.
- **Contact:**
  - The Admissions tab is now a short "ask a question" form plus a link to the full application.
  - The transport card links to the bus routes on Admissions. Its separate list of areas is gone
    because it differed from the routes.
  - The SchoolPay wording matches Admissions.
  - The FAQ points to Admissions for fees, payments, bus routes and term dates.
  - Hours and social links come from `siteconfig.py`.
- **Shared:** radio buttons are round, with a dot when chosen. Unused Admissions CSS was removed.
- **To confirm with the school:**
  - 2027 fees per class.
  - The boarding fee.
  - Term 2 and Term 3 dates.
  - Which bus routes and areas are correct.


## v2.3.1 — About page update (11 Dec 2026)
- The Milestones section is removed.
- "Meet Our Team" is now a grouped staff directory:
  - School Leadership (8): everyone shown.
  - Primary Teaching Staff (12), Nursery Teaching Staff (6) and Support Staff (8): each shows its
    first row (4 cards on computers, 3 on tablets, 2 on phones). "Show all N … staff" opens the rest
    and "Show fewer" closes it.
  - Filter chips (All / Leadership / Primary / Nursery / Support, with counts) and a name or role
    search.
  - "Join Our Team" (QR code + Apply Now) sits below the groups.
- Staff are listed in `abaa-src/staff.py`, one line per person. Roles without a name show as
  "Name to be added" until filled. Set `SHOW_TEMPLATES = False` to hide unfilled roles before launch.
- Leadership cards can show phone and email buttons when they are added in `staff.py`.


## v2.3.0 — Phase 3: About + Programmes (11 Dec 2026)
- **About** is about half as long on phones (about 11 screens, was about 23).
  - Our Story: rewritten, with no PLE ranking claim and no Creche.
  - Milestones are a swipe row in date order. The "13 years of service" line is gone.
  - Vision, Mission & Values: typos fixed.
  - Team is a swipe row. People with two roles now have one card, and the "Join Our Team" card keeps the QR code.
  - Facilities are a swipe row. Tap a photo to see it full screen.
  - Accreditations are kept.
  - Removed: the statistics strip (it repeated the homepage). Teaching philosophy moved to Programmes
    ("How We Teach"), and school transport moved to Admissions (#transport).
- **Programmes** is about 10 phone screens long (was about 17).
  - Tabs: Nursery K.1–K.3 · Lower Primary P.1–P.3 · Upper Primary P.4–P.7 · Day & Boarding (new).
    Each tab has an overview, year-by-year or learning outcomes, subjects, and how to join.
  - Day Care, Baby Class and After School Care are removed. Old links to those tabs open Nursery or
    Day & Boarding.
  - Fees are removed from this page; the hero, closing banner and FAQ link to Admissions → Fees.
  - "How We Teach" merges the curriculum pillars and teaching philosophy.
  - "A Day at ABAA" is a swipe row from 7:30 am to 5:00 pm.
  - The FAQ keeps only questions about classes.
- **Admissions:** new Transport section (routes, pickup times, safety). The bursary FAQ moved here
  from Programmes.
- **Menus:** the Programmes menu and footer gain "Day & Boarding" (programs.html#boarding).
- **Shared:**
  - Long swipe rows show "3 / 11" instead of many dots.
  - The team row shows smaller cards on phones.
  - About 20 KB of unused CSS from the old Programmes and About designs was removed.
- **To confirm with the school (placeholders in the text):**
  - Founding year and the milestone dates.
  - Which classes can board, visiting days and the boarding checklist.
  - Staff photos: replace `assets/images/profile.webp` for each person.

## v2.2.0 — Phase 2: Homepage

- Homepage is about a third shorter on phones (about 13 screens including the footer, was about 20).
  The hero is unchanged.
- New "Find your way" tiles near the top: one tile for every page (About, Programmes, Activities,
  Admissions, Gallery, News, Contact, Portal).
- Every section is now a short summary with a "Read more" or "View all" link to the page that holds
  the detail. Programmes, activities, photos and news are swipeable rows on phones, with arrows and
  dots on computers.
- Programmes: only Nursery K.1–K.3, Lower Primary P.1–P.3 and Upper Primary P.4–P.7. The Day Care,
  Baby Class and After School cards are gone from the homepage.
- "Welcome to ABAA" merges the old "Why choose ABAA" block. It has 6 short points, and the transport,
  fees and curriculum points now live on their own pages.
- New Admissions card: Term 1 2027 dates, a live "days to go" countdown and 3 steps, linking to
  How to Apply, Fees and Documents.
- "Life at ABAA" photo row (placeholders) leads to the Gallery, with TikTok, Instagram, Facebook and
  YouTube buttons. The Instagram handle is corrected to @abaapreparatoryschool.
- The closing banner on the homepage is now "Come and See ABAA for Yourself" (Book a Visit, Call,
  WhatsApp), so it does not repeat the Admissions card.
- Fixes for every page:
  - Three stock photos used in the Admissions, News and Contact heroes no longer existed on
    Unsplash, so those heroes showed broken images. They have been replaced.
  - Any stock photo that fails to load is now replaced by a maroon and gold placehold.co image.
  - Slider dots are proper dots on phones (they were tall bars).
  - Counters show two per row on small phones.
- Page sources can now use {{tokens}} for school facts (e.g. {{term_start}}, {{hours_open}}). Hours and
  term dates on the homepage come from `siteconfig.py`.
- The Gallery links point to `gallery.html`, which is built in Phase 6. Until then they show the 404 page.

## v2.1.0 — Phase 1: shared design

- One page template for every page: same navbar, mobile menu, footer, closing banner.
- Every inner page (About, Programmes, Activities, Admissions, News, Contact) uses the About-style
  hero: maroon + particles, text on the left, photos on the right (text first, photo below on phones).
  Homepage hero unchanged.
- One type scale everywhere (homepage = reference). Hero headline 64px desktop / 36px phone,
  hero intro 18 / 16px, section titles 48 / 30px.
- Particles also in every closing banner, the homepage statistics strip, the Activities sports-day
  section and the News newsletter box. Each starts when it scrolls into view and pauses off-screen.
- "There's More to Discover" cards at the end of each inner page, linking to the page with the detail.
- School facts corrected: office hours Mon–Fri 7:30 am – 5:00 pm; Term 1 2027 = Mon 1 Feb – Fri 30 Apr;
  Day & Boarding; Nursery K.1–K.3, Lower Primary P.1–P.3, Upper Primary P.4–P.7; PLE results removed;
  TikTok @abaapreparatory. Admissions hero shows a live "days to go" countdown to 1 February.
- Hero photos are Unsplash placeholders — replace with the school's own photos when ready.
- Still to come (Phases 4–6): Admissions + Contact, Activities + News, gallery.html, privacy page, 404 redesign.

## Deploying
1. Upload everything **except** `assets/images/` sub-folders you already have on the server
   (this package has empty image folders — don't let them replace your photos).
   New image files to upload: `assets/images/logo/abaa-logo-128.webp`, `favicon-32.png`,
   `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `assets/images/og-images/*.jpg`,
   `assets/images/profile.webp`, `assets/images/404.webp`.
2. Folders: `assets/fonts/`, `assets/vendor/`, `css/pages/`.
3. Root files: `.htaccess`, `robots.txt`, `sitemap.xml`, `site.webmanifest`, `favicon.ico`.
   `.htaccess` is hidden on some computers — make sure it is uploaded.
4. In Google Search Console: submit `https://abaapreparatory.sc.ug/sitemap.xml`.

## Changing hours, term dates, phone numbers (the separate "site source" zip)
The pages are generated from `abaa-src/`. School facts live in ONE file, `abaa-src/siteconfig.py`
(`SCHOOL = dict(...)`: hours, term dates, phones, email, social links). Edit it, then run:

    python3 abaa-src/build.py path/to/abaapreparatory.sc.ug

and every page, footer and Google structured-data block updates. Page content is in
`abaa-src/pages/<page>.main.html`. If you edit a built .html file directly instead, tell Kawil/Claude
so the change is copied into the source — otherwise the next build overwrites it.
Bump `VERSION` in `siteconfig.py` whenever CSS/JS change, so browsers fetch the new files.

## Editing later
- Page-specific CSS lives in `css/pages/<page>.css` (homepage: `css/pages/index.css`); shared components
  are in `css/style.css`:
  - §8d hero
  - §39 shared components
  - §40 type scale
  - §41 swipe rails, "read more" links and info pills
- A swipe row is a `.rail` block (see the homepage source). Add `data-per-view="3"` or `"4"` for the
  number of cards on computers. `js/main.js` starts each row when it comes near the screen.
- Libraries are self-hosted in `assets/vendor/`; each page loads only what it uses.
- Font Awesome is a subset (`assets/vendor/fontawesome.min.css`). A **new** icon name will not show
  until the subset is regenerated — ask Kawil/Claude to rebuild it.

## Earlier changes (v2.0 – v2.0.1)
- Scrolling fixed; no bottom bar on phones; particles on phones; no sideways scroll on Programmes.
- No full-screen preloader; self-hosted fonts, icons and libraries; logo 432 KB → 9 KB; share images ~100 KB.
- SEO: titles, descriptions, canonical URLs, Open Graph, schema.org School + Breadcrumb + FAQ, sitemap, robots.
- All forms hand the parent's message to WhatsApp (+256 726 557 356).
- Accessibility: contrast, link names, ARIA, tap targets, focus outlines.
