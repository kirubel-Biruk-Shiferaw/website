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

## GitHub setup
1. Push this folder to `main` of https://github.com/kirubel-Biruk-Shiferaw/website
2. In the repo, go to Settings → Pages and set Source to **GitHub Actions**.
3. The site is then live at https://kirubel-biruk-shiferaw.github.io/website/

## Custom domain (optional)
Buy a domain, then in `astro.config.mjs` set `site` to it and remove `base`, add a `public/CNAME` file
containing the domain, point DNS at GitHub Pages, and enter the domain under Settings → Pages.
