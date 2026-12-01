cat > README.md <<'EOF'
# Dhruv Patel | Portfolio

Personal portfolio built with React, TypeScript, Vite and Tailwind CSS. A dark, glass-style design with scroll animations, a responsive layout and a third-party notices page.

**Live site:** https://dhruv-patel-three.vercel.app/

## Tech stack
React 18, TypeScript, Vite, Tailwind CSS, Lucide icons. Deployed on Vercel.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check and production build to dist/
```

## Edit content
All text, links and skills live in `src/data.ts`.
- Photo: put an image at `public/profile.jpg`, then set `photoUrl` to `"/profile.jpg"`.
- Resume: put a PDF at `public/resume.pdf`, then set `resumeUrl` to `"/resume.pdf"`.

## Deploy
Push to `main` and Vercel redeploys automatically.
EOF
git add . && git commit -m "Improve README" && git push
