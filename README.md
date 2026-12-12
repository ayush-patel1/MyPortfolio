# Ayush Patel — Engineering portfolio

An original, mobile-first portfolio with seven static pages. Plain HTML, CSS and ES modules, generated at build time using Node’s standard library. No framework, runtime dependencies, tracking, remote fonts or API keys.

## Run locally
Use Node.js 20 or newer. From the repository root run:
```sh
npm run dev
```
Open http://127.0.0.1:4173. Re-run after editing to rebuild. To choose a different port set the PORT environment variable.

## Build and deploy
```sh
npm run build
npm run preview
```
Deploy the contents of dist/ to a static host at the domain root. Vercel configuration is included. On Netlify, choose the build command npm run build and publish directory dist. Serve directory index files normally; no SPA fallback is required. Only the assets used by the new site are copied to dist.

## Edit
| Path | Purpose |
| --- | --- |
| studio/build.mjs | Complete HTML templates, routes and build step |
| studio/design.css | Mobile-first design tokens, layout and reduced-motion rules |
| studio/motion.js | Pointer interaction and signal experiment |
| studio/serve.mjs | Local static preview |
| src/data/portfolioData.js | Project facts, links, experience and achievements |
| public/images/ | Ayush’s portrait and existing project artwork |
| docs/design.md | Reference analysis, design decisions and site map |
| docs/wireframes.svg | Low-fidelity desktop and mobile wireframes |

The former React source is retained for history and is excluded from the build. The deployed entry point is dist/index.html. Use npm run dev rather than an old Vite workflow.

## Accessibility checks
Tab from the skip link through navigation, project links, experience disclosures and footer. In the playground, use the arrow keys on the slider and Space on the play/pause button. Check reduced-motion settings, page reflow at 320 CSS pixels and browsing with JavaScript disabled. Automated checks supplement manual testing and do not certify WCAG conformance.
