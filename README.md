# Hazem Abdelraouf Mohammed — Mobile Engineering Portfolio

Personal portfolio showcasing Native Android (Kotlin, Jetpack Compose), Kotlin Multiplatform (KMP), Flutter, and iOS SwiftUI work — complete with an interactive Pixel 8 Pro emulator, project case studies, 3D region globe, command palette (`⌘K`), and live GitHub activity heatmap.

## Tech Stack

- **Bundler & Language:** Vite 5, TypeScript 5
- **Graphics & Motion:** Three.js, Cobe (3D globe), Anime.js, Motion
- **Icons & Styling:** Lucide, modular CSS with light/dark theme tokens

## Local Development

```bash
npm install
npm run dev      # Starts dev server on http://localhost:3000
npm run build    # Type-checks (tsc) and builds production bundle into dist/
npm run preview  # Previews the production build locally
```

## GitHub Flow & Vercel Deployment

This repository is connected to Vercel for zero-config CI/CD:

1. **Feature / update work:**
   ```bash
   git checkout -b feature/my-update
   # make edits, then commit & push
   git add .
   git commit -m "Describe your change"
   git push -u origin feature/my-update
   ```
2. **Preview deployment:** Open a Pull Request on GitHub — Vercel automatically builds a unique **Preview URL** and comments it on the PR.
3. **Production deployment:** Merge the PR (or push directly) into `main` — Vercel automatically rebuilds and updates the live production site.
