# divyagopalnadar.github.io

Personal site of **Divya Gopal**, Senior Software Engineer · AI & ML. Live at
**[divyagopalnadar.github.io](https://divyagopalnadar.github.io)**.

![Site screenshot](docs/screenshot.jpg)

## Stack

- **React 19 + TypeScript** (strict), bundled with **Vite**
- **CSS Modules** with a small design-token layer (`src/styles/global.css`); light and dark themes with no flash on load
- **Vitest + Testing Library** for content and behaviour tests
- **oxlint** for linting
- **GitHub Actions** runs lint, typecheck, tests and build on every push, then deploys `main` to GitHub Pages

The site uses React and browser APIs. Geist is bundled locally.

## Interactive desk

Use the monitor to play five illustrated chapters. The arrow keys step through the story and Escape returns to the introduction. Reduced motion keeps the chapters manual. The lamp switches between day and night, the sketchbook opens projects, and the coffee mug reveals a heart.

Chapter copy lives in `src/content/profile.ts`. The SVG animations live in `StoryScene.tsx`. Both [workspace illustrations](docs/illustrations.md) share the same dimensions so the buttons stay aligned as the screen resizes.

The books open the AI/ML Lab. The mouse opens the UI Playground. The keyboard opens the command palette, also available with ⌘ K or Ctrl K. Use the arrow keys and Enter to jump to a result. Escape closes the dialog.

## Portfolio features

- **AI/ML Lab** compares recorded results with their original settings. The course list describes the Westcliff curriculum. Experiments and shorter notes describe specific assignments. Keep private chats, notebooks and course documents out of the public build.
- **UI Playground** pairs live desk controls, SVG animation and a customer segmentation chart with short code walkthroughs.
- **Selected work and experience** let visitors follow each product workflow and expand the roles on the career timeline.
- **Ask Divya** matches questions locally to prepared answers and portfolio entries. It makes no model calls and clears the conversation when the dialog closes.

## Structure

```
src/
  content/       Profile, lab results, playground examples and local Q&A topics
  components/    One component per section, each with a co-located CSS module
  hooks/         useTheme: system preference, persisted override
  styles/        Design tokens and base styles
```

To update the site, edit `src/content/profile.ts`, `lab.ts`, `playground.ts` or `guide.ts`. To show a résumé download button, add the PDF to
`public/` and set `resumeUrl: '/resume.pdf'` on `profile`.

## Accessibility

Semantic landmarks and heading order, a skip link, visible focus styles, labelled icon buttons,
descriptive alt text, and `prefers-reduced-motion` support. The tests check the heading structure,
the nav targets and the external link attributes.

## Development

```bash
npm install
npm run dev        # http://localhost:5173
npm run check      # lint + typecheck + tests
npm run build      # production build to dist/
```

## Deployment

Pushing to `main` deploys through `.github/workflows/deploy.yml`. One-time setup: in the repository's
**Settings → Pages**, set **Source** to **GitHub Actions**.
