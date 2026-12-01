# Mohamad Haashim – Portfolio

Next.js 15 static site, deployed to GitHub Pages via GitHub Actions.

## Local development
```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy
Push to `main`. The workflow in `.github/workflows/deploy.yml` builds the static
export (`out/`) and publishes it. Set these repository **Secrets** first:

- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
