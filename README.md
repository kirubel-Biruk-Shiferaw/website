# Kirubel Biruk Shiferaw – personal website

Built with [Astro](https://astro.build) and deployed to GitHub Pages with GitHub Actions.

## Update content
Almost everything on the site comes from `src/data/profile.ts`. Edit it, commit, and push to `main`; the
workflow in `.github/workflows/deploy.yml` rebuilds and publishes the site automatically.

- Profile photo: `public/images/profile.jpg`
- Social preview image: `public/images/og.jpg`
- CV download: `public/Kirubel_Shiferaw_CV.pdf`

## Run locally
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## First-time GitHub setup
1. Create a repo named `kirubel-Biruk-Shiferaw.github.io` and push this folder to `main`.
2. In the repo, go to Settings → Pages and set Source to **GitHub Actions**.
3. The site is then live at https://kirubel-biruk-shiferaw.github.io/
