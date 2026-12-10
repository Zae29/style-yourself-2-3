# Style Yourself website

Clean cuts. Consistent quality. Every time.

This is the customer-facing website for Style Yourself, built with React, Vite and Tailwind CSS and hosted on Netlify. It talks to the Style Yourself API, which lives in the separate `style-yourself-2-2` repository and runs on Render. The API cannot run on Netlify, because AI previews can take up to two minutes and Netlify Functions stop much sooner.

## Deploy on Netlify

Deploy the API first (see the `style-yourself-2-2` README) so you have its address, such as `https://style-yourself-api.onrender.com`.

1. In Netlify, choose Add new project > Import an existing project > GitHub, and pick this repository.
2. Netlify reads `netlify.toml`, so the build settings fill in by themselves: build command `npm run build`, publish directory `dist`, Node 22.
3. Before deploying, add an environment variable: `VITE_API_URL` = your API address, with no trailing slash. The build stops with an error if it is missing, so a site that cannot reach the API is never published.
4. Deploy. Netlify gives you an address like `https://your-site-name.netlify.app`. You can rename it under Site configuration > Site details, or add your own domain.
5. On Render, set the API's `CORS_ORIGIN` and `CLIENT_URL` to that exact Netlify address, then redeploy the API. Without this step the browser blocks every request from the site to the API. `CORS_ORIGIN` accepts several addresses separated by commas if you also keep another domain.
6. Open the site, register an account, and run a hairstyle preview to confirm it reaches the API.

After this, every push to the `main` branch redeploys the site automatically. Changing `VITE_API_URL` needs a new deploy (Deploys > Trigger deploy), because the address is built into the site.

## Run locally

```bash
cp .env.example .env
npm install
npm run dev
```

Set `VITE_API_URL` in `.env` to your API, for example `http://localhost:8080` when running the API from the `style-yourself-2-2` repository. The site opens at http://localhost:5173.

## What is in here

- `src/pages` holds the pages: discover (swipe), styles, try-on, stylists, booking, shop, cart, gallery, recommendations, profile and the admin dashboard.
- `src/components/TryOn.jsx` runs the AI preview, the glasses/shades/outfit looks and the 360° view.
- `src/pages/Discover.jsx` is the swipe deck, and `src/components/TodayLook.jsx` is the daily look card on the "For you" page. Both need the API version that has the `/api/discover` routes.
- `netlify.toml` holds the build settings, the rule that sends every page route to the React app, and caching headers.
- `.github/workflows/ci.yml` checks that the site builds on every push.
