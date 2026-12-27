# TASKDO — Coming soon website

A plain HTML, CSS, and JavaScript "coming soon" website for **TASKDO**, a planned service in India where college students (18+) help older parents with shopping, errands, phone and app help, companionship, and hobbies. No medical or nursing work. No backend, database, login, payments, analytics, or tracking cookies.

## Files

- `index.html` — main one-page site (glass sticky header with language picker, animated sun/moon Light/Dark toggle and Light, Dark, Teal, and Lavender theme options, scroll progress bar, split hero with `TASKDO` icon card, slow infinite activity photo carousel, dual-audience tab switcher, scroll-filling example visit timeline, help vs. will-not cards, 5-step process grid, dark planned-safety showcase band, coming soon roadmap, native `<details>` FAQ accordion, closing CTA banner, footer)
- `privacy.html` — plain-language draft privacy notice (**draft — needs legal review**)
- `styles.css` — mobile-first styles with Light, Dark, Teal, and Lavender themes, animated theme icons, `Plus Jakarta Sans` + `Inter` + `Noto Sans Devanagari` fonts, smooth CSS/scroll animations (respecting `prefers-reduced-motion`)
- `script.js` — single `SITE_CONFIG` placeholder object, `TRANSLATIONS` object (`en` and `hi`), persistent theme selection, dual-audience tab logic, scroll progress/timeline fill, scroll-reveal observer, and link/language switching
- `taskdo_icon.png` — `TASKDO` brand icon used in header, hero card, footer, favicon, and Open Graph tags
- `images/` — illustrative activity photos (`activity-shopping.jpg`, `activity-phone.jpg`, `activity-walk.jpg`, `activity-chess.jpg`) used in the activity gallery and example visit timeline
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
