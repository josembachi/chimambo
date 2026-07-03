Deploy instructions - Chimambo SU

This repository already contains a Next.js app and a static `chimambo.html` (in the project root). To publish the current site using Next.js and Vercel follow these steps:

1) Prepare the repository
- Commit changes locally and push to a GitHub repository (create one if needed):

```bash
git init
git add .
git commit -m "Chimambo SU: client-focused homepage and Next.js public asset"
# create repo on GitHub and follow instructions to add remote 'origin'
git push -u origin main
```

2) Deploy to Vercel (recommended - free hobby tier)
- Go to https://vercel.com/new
- Import your GitHub repository and follow the prompts
- For framework preset choose "Next.js" (Vercel usually detects it automatically)
- For the build & output settings, defaults are fine. Click Deploy.

After deployment Vercel will provide a public URL (e.g. https://your-project.vercel.app). The static file will be available at `/chimambo.html` and the Next.js app will run at the root.

3) Run locally (optional)

```bash
# install
pnpm install    # or npm install
# run dev server
pnpm dev        # or npm run dev
# open http://localhost:3000/chimambo.html
```

Notes and limitations
- I cannot publish to an internet host from this environment. You need to push the repository to GitHub (or connect your Vercel account) to complete the deployment.
- If you want me to prepare a GitHub repo and deploy it for you, provide a GitHub token or invite, or perform the git push yourself and I can help finish remaining steps.

If you want, I can also convert the `chimambo.html` static content into a proper Next.js page (React + app router) so the site is fully integrated into the Next app instead of being a static public file. Tell me which option you prefer.