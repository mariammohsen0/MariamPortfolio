# Mariam Mohsen — UI/UX Portfolio

A multi-page static portfolio built with HTML5, CSS3, and Vanilla JavaScript.

## Run locally

Shared header and footer are loaded with `fetch`, so run the site through a local HTTP server (do not open the HTML files directly with `file://`).

### Python
1. Open a terminal in this folder.
2. Run: `python -m http.server 5500`
3. Visit: http://localhost:5500

### Cursor / VS Code
You can also use a local static-server extension and open `index.html` through its local server.

## Customize content

Edit `js/config.js`:
- Add your real contact and social URLs.
- Set `cvPath` after placing your CV in `assets/cv/`.
- Add project summaries, categories, years, cover images, and Behance URLs.
- Add real certificate records to `certificates`.
- Add skill names only when you are ready to provide them.

Project images belong in `assets/images/projects/`. Portrait images belong in `assets/images/portrait/`. Certificate images belong in `assets/certificates/`.

Do not add private credentials to public source files.

## EmailJS setup

1. Create an EmailJS account and configure an email service and template.
2. Add the Service ID, Template ID, and Public Key to `emailjs` in `js/config.js`.
3. Ensure your EmailJS template accepts `from_name`, `reply_to`, `subject`, `service_type`, and `message`.
4. Test the form on the deployed site.

The contact form validates fields even before EmailJS is configured. It will not send until all three values are supplied.

## Fonts

The site currently uses Google Fonts through CSS with system fallbacks. If you prefer self-hosted fonts, add licensed `.woff2` files under `assets/fonts/` and replace the `@import` with local `@font-face` declarations.

## Deploy

### GitHub Pages
1. Create a GitHub repository.
2. Upload the project contents to the repository root.
3. In repository Settings → Pages, choose the deployment branch and root folder.
4. Wait for the published URL and test all pages and assets.

### Netlify
1. Sign in to Netlify.
2. Choose Add new site → Deploy manually, or connect your Git repository.
3. Upload the project folder or select the repository.
4. Publish and test all routes and form configuration.

This project is not deployed automatically by this package.
