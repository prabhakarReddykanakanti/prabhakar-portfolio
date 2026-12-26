# Prabhakar Reddy Kanakanti — Developer Portfolio

A personal portfolio for a Java Full Stack Developer specializing in Spring Boot, React, and AI integration. It presents two engineering case studies alongside an interactive skills explorer, education, credentials, and a downloadable [resume](public/portfolio-assets/resume.pdf).

## Features

- **CampusCash** walks through a seven-step cash and UPI exchange. The case study explains exact and partial matches, reservation expiry, transaction rollback, consent, and automated testing.
- **Document AI** illustrates PDF question answering with a sample document, highlighted passages, and a scripted response. Its architecture diagram traces the path from PDF extraction and vector embeddings to retrieval and streamed answers.
- **My Toolkit** groups 49 skills into nine categories. Each category has a 3D model, with a visual fallback when WebGL is unavailable. The **View All Skills** dialog provides a keyboard-accessible overview.
- **Accessible controls** let visitors step through, pause, and replay demonstrations. The layout adapts to smaller screens and respects reduced-motion preferences.
- **Contact and credentials** include profile links, credential verification links, email copying, and the original resume PDF.

The project walkthroughs run locally in the browser using sample data. Document AI also links to its [source code](https://github.com/prabhakarReddykanakanti/Document-AI) and [live demo](https://document-aii.netlify.app/).

## Technology stack

| Area | Tools |
| --- | --- |
| Interface | React 19, TypeScript, Tailwind CSS 4, Lucide React |
| Animation and scrolling | GSAP, ScrollTrigger, SplitText, Lenis |
| 3D rendering | Three.js, React Three Fiber, Drei |
| Build and lint | Vite 8, TypeScript, Oxlint |

The 3D scene loads as the toolkit approaches the viewport. The fallback stays visible until the first successful WebGL frame.

## Local installation

Install Node.js 22.12 or later and npm. Clone the repository and install the dependencies from the lockfile.

```sh
git clone https://github.com/prabhakarReddykanakanti/prabhakar-portfolio.git
cd prabhakar-portfolio
npm ci
npm run dev
```

Open the local URL printed by Vite. Fontsource packages supply the fonts, and the repository includes the photographs and resume. The site requires no API keys or environment variables.

## Development and production

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload. |
| `npm run lint` | Check the source with Oxlint. |
| `npm run build` | Type-check the project and generate the production site in `dist/`. |
| `npm run preview` | Serve the production build locally after running `npm run build`. |

## Project structure

- [`src/components/`](src/components/) contains the portfolio sections, project walkthroughs, case studies, and 3D scene.
- [`src/data/`](src/data/) contains the project descriptions, skills, credentials, and profile links.
- [`src/motion.ts`](src/motion.ts) handles scrolling, navigation, and shared animations.
- [`src/styles/`](src/styles/) and [`src/index.css`](src/index.css) define the typography, layout, and responsive styling.
- [`public/portfolio-assets/`](public/portfolio-assets/) holds the original photographs and resume.
