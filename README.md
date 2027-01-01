# TASKDO — Coming soon website

A plain HTML, CSS, and JavaScript "coming soon" website for **TASKDO**, a planned service in India where college students aged 18+ provide everyday help to women, men, children, and families. Activities include errands, phone and app help, companionship, learning, and hobbies. No medical or nursing work. No backend, database, login, payments, analytics, or tracking cookies.

## Files

The site is a small multi-page app. Every page shares the same header, mobile bottom tab bar and footer.

- `index.html` — Home: hero with "Find Help" / "Join as Student" buttons, tile grid linking to each section, closing waitlist CTA
- `services.html` — Our services: activity gallery, services overview, clear boundaries (what volunteers will and will not do)
- `how-it-works.html` — Example visit timeline, how it will work, planned safety, coming-soon roadmap
- `join.html` — Waitlist page with Family / Student tabs. Deep links: `join.html#family` and `join.html#student`
- `faq.html` — Common questions and closing CTA
- `about.html` — Our Story, vision, founder, and partners
- `students.html` — For students: vibe explorer, earnings estimate calculator, journey, FAQ
- `work-with-us.html` — Partners and collaborators: intro message builder and process
- `privacy.html` — plain-language draft privacy notice (**draft — needs legal review**)
- `styles.css` — mobile-first styles with Light and Dark modes, animated theme icons, `Plus Jakarta Sans` + `Inter` + `Noto Sans Devanagari` fonts, smooth CSS/scroll animations (respecting `prefers-reduced-motion`)
- `app.css` — app layer loaded after `styles.css`: page heroes with breadcrumbs, home tile grid, mobile bottom tab bar, and the mobile header layout
- `script.js` — single `SITE_CONFIG` placeholder object, `TRANSLATIONS` object (`en` and `hi`), persistent theme selection, dual-audience tab logic (including `#student` deep links), scroll progress/timeline fill, scroll-reveal observer, and link/language switching
- `taskdo_icon.png` — `TASKDO` brand icon used in header, hero card, footer, favicon, and Open Graph tags
- `images/` — activity images used in the gallery and example visit timeline
- `README.md` — this guide

## Before you launch

### 1. Edit the placeholders in `script.js`

Open `script.js` and update the values inside `SITE_CONFIG`:

```js
const SITE_CONFIG = {
  BRAND_NAME: "TASKDO",
  FAMILY_FORM_URL: "FAMILY_FORM_URL",
  STUDENT_FORM_URL: "STUDENT_FORM_URL",
  WHATSAPP_NUMBER: "+91 7470852682",
  CONTACT_EMAIL: "contact@taskdo.in",
};
```

- `BRAND_NAME`: set to `"TASKDO"`.
- `FAMILY_FORM_URL`: full `https://` link to your Google Form for adult children/families.
- `STUDENT_FORM_URL`: full `https://` link to your Google Form for college students (18+).
- `WHATSAPP_NUMBER`: full number with country code (for example, `"+91 98765 43210"`). Spaces and symbols are stripped automatically to build the `https://wa.me/...` link.
- `CONTACT_EMAIL`: the email address for questions and data deletion requests (for example, `"hello@example.com"`).

While a placeholder URL is left unchanged, clicking a waitlist button displays a short inline notice instead of leading to a broken 404 link.

### 2. Optional image & metadata cleanup

- Replace `CONTACT_EMAIL` and `WHATSAPP_NUMBER` fallback labels in the footers of `index.html` and `privacy.html` if desired.
- For best browser compatibility and smaller file size, you can optionally rename `taskdo_icon.png` to `taskdo-icon.jpg` (or export a transparent PNG) and update the `href`/`src` paths.
- Once deployed, you can add `<meta property="og:url" content="https://your-domain/" />` and point `og:image` to the full absolute URL for richer WhatsApp/social previews.

### 3. Human review required

- **Hindi copy needs human review:** All Hindi strings live under `TRANSLATIONS.hi` in `script.js`. They are drafts and should be reviewed by a native Hindi speaker for tone, clarity, and natural phrasing before launch.
- **Privacy notice needs legal review:** `privacy.html` is a plain-language draft explaining the waitlist form fields (name, phone, area, interest), Google Forms storage, theme preference storage in the browser, and deletion requests. Have it reviewed by a qualified legal advisor before public launch.

## Preview locally

Open `index.html` directly, or run a simple static server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000/` (English) or `http://localhost:8000/?lang=hi` (Hindi).

## Deploy

All paths are relative (`styles.css`, `script.js`, `taskdo_icon.png`, `privacy.html`, `index.html`), so these files deploy unchanged to static hosts.

### GitHub Pages

1. Push all files to the root of a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select your branch (e.g. `main`) and folder `/ (root)`, and click **Save**.

### Cloudflare Pages

1. Push the files to a Git repository, or drag and drop the folder in Cloudflare **Workers & Pages**.
2. Leave the build command **empty** and set the output directory to `/` (project root).
3. Deploy. No build step or environment variables are required.
