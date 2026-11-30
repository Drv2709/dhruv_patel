# Dhruv Patel | Portfolio

Personal portfolio built with React, TypeScript, Vite and Tailwind CSS. Dark mode by default with a light mode toggle, responsive from phones to desktops.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and build to dist/
```

## Edit content
All text, links and skills live in `src/data.ts`.
- Photo: put an image at `public/profile.jpg`, then set `photoUrl: "/profile.jpg"`.
- Resume: put a PDF at `public/resume.pdf`, then set `resumeUrl: "/resume.pdf"`. Until then the Resume buttons show as "coming soon".

## Deploy on Vercel
1. Push this repo to GitHub.
2. In Vercel choose **Add New > Project**, import the repo. Vercel detects Vite automatically (build `npm run build`, output `dist`).
3. Click **Deploy**. Every push to `main` redeploys.
