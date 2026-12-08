# Schedule Robot – mobile & web app

An installable app (PWA) for the Schedule Robot Google Apps Script web app.
One link works everywhere: open it in a browser, or install it to the home
screen on Android, iPhone/iPad, Windows, Mac or ChromeOS. It opens full-screen
with its own icon, like a regular app. Updates to the Apps Script show up
immediately – nobody has to reinstall.

## Setup (one time)

### 1. Allow the Apps Script to be shown inside the app
In your Apps Script project, update `doGet()` as shown in
[`apps-script/doGet-example.gs`](apps-script/doGet-example.gs)
(`.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)` and the
viewport meta tag), then **Deploy → Manage deployments → Edit → New version → Deploy**.
Without this step the app shows a blank screen.

Also check the deployment's **Who has access** setting – use *Anyone* if
people outside your Google account/organization need to use it.

### 2. Publish the app with GitHub Pages (free)
1. Merge this branch into `main`.
2. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` publishes the site. Your link will be
   `https://pinhas019.github.io/schedule-robot-app/`
   (GitHub Pages on a private repo requires a paid GitHub plan – otherwise make the repo public,
   or host the same files on Netlify / Cloudflare Pages / Firebase Hosting, all free).

If you ever redeploy the script as a *new* deployment with a new `/exec` URL, update it in `config.js`.

## Installing on phones
Send everyone the GitHub Pages link.

- **Android (Chrome):** open the link → tap **Install** in the blue bar (or ⋮ menu → *Install app*).
- **iPhone / iPad (Safari):** open the link → **Share** ⬆ → **Add to Home Screen**.
- **Computer (Chrome / Edge):** click the install icon in the address bar.

## Optional: Google Play / App Store
To publish to the stores, paste the GitHub Pages link into
[PWABuilder.com](https://www.pwabuilder.com) – it generates an Android package
(for Google Play, one-time $25 developer fee) and an iOS project
(App Store, $99/year Apple developer account) from this PWA. Not needed for
installing via the link above.

## Files
| File | Purpose |
|---|---|
| `index.html`, `app.js`, `style.css` | App shell that shows the Apps Script app full-screen, with install prompt and offline screen |
| `config.js` | The Apps Script `/exec` URL |
| `manifest.webmanifest`, `icons/` | App name, colors and icons for installing |
| `sw.js` | Service worker (required for install; caches the shell) |
| `apps-script/doGet-example.gs` | The change needed in your Apps Script |
