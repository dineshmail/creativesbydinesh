# Creatives by Dinesh

Static portfolio website prepared for local testing and GitHub Pages deployment.

## Project structure

```text
creatives-by-dinesh/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       └── main.js
└── README.md
```

## Test locally

1. Open this folder in Visual Studio Code.
2. Open `index.html` with the Live Server extension, or run a local server:

   ```bash
   python -m http.server 5500
   ```

3. Visit `http://localhost:5500`.

## Deploy to GitHub Pages

1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root (so `index.html` is at the root).
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.

## Important notes

- Website text, layout, styling, interactions, metadata and structured data have been retained.
- The original builder-only bootstrap and `/_sdk/` telemetry/editor/data/resizing scripts were excluded because those SDK files are not included in a normal GitHub Pages project. The website's own application JavaScript remains in `assets/js/main.js`.
- The enquiry form currently uses `hello@example.com` as its mailto destination. Replace that address with the intended business email before publishing if you want enquiries delivered to the correct inbox.
- This is a static HTML/CSS/JavaScript site; no build or npm install is required.
