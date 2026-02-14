# Mobile-First React Web App

Starter app built with React + Vite, designed for mobile-first usage with:

- Main page and hamburger menu
- Local-only data storage (`localStorage`)
- GitHub Pages deploy scripts

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this project.
2. Install dependencies:

```bash
npm install
```

3. Deploy:

```bash
npm run deploy
```

This project uses `base: "./"` in `vite.config.js` so static assets resolve correctly from GitHub Pages.
