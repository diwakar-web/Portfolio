# Diwakar Nagar — Personal Portfolio

A personal portfolio website showcasing my projects, craft, career timeline, and achievements — built with React, Vite, and an interactive WebGL sanctuary experience powered by **Kage**.

## Kage Experience & Architecture

The visual atmosphere and 3D WebGL backdrop of this portfolio are built on **Kage** (`影の道`), the Kyoto mountain temple after-dark interactive experience from [ThreeUI Community](https://threeui.com) (`@designcodeio/threeui`).

- **Custom React Engine (`src/kage/kageEngine.js`, `src/kage/kage.css`)**: Adapts the Kage Three.js sanctuary engine with React lifecycle management (`mountKageEngine`), driving the live WebGL temple scene, scroll-linked camera rig (`data-cam` chapters), parallax foreground layers, and preloader.
- **Original Kage Scene (`src/components/KageScene.jsx`)**: Integrates `KageLandingPage` directly from `@designcodeio/threeui/components/KageLandingPage`. You can switch to the standalone original Kage scene from the **Original Kage Scene ↗** button in the footer or by visiting `?scene=kage`.
- **Static Scene & Assets (`public/landing-pages/`)**: Includes `kage.html`, bundled `three.min.js`, `Onest` font styles, foreground cutouts, and generated scene textures under `public/landing-pages/secret-pathways-assets/`.

## Portfolio Chapters

- **00 · Hero (`src/components/Hero.jsx`)**: Introduction, role overview, and featured work preview.
- **01 · About Me (`src/components/About.jsx`)**: Bio, animated stats, portrait, and downloadable resume (`public/Diwakar-Resume.pdf`).
- **02 · Selected Works (`src/components/Projects.jsx`)**: Featured works plus a full 12-project archive modal (including AeroXplore.in, ARTIKA.life, VIGYX, FitBox Sports, NetRIUM.site, dashboards, and experiments).
- **03 · Craft & Experience (`src/components/Services.jsx`)**: Core disciplines across UI/UX design, full-stack development, tooling, and creative direction alongside a career timeline.
- **04 · Honors & Milestones (`src/components/Achievements.jsx`)**: Highlights and full archive modal of certifications, events, competitions, and creative milestones.
- **05 · Create & Contact (`src/components/Contact.jsx`, `src/components/ContactModal.jsx`)**: Interactive contact dialog supporting email and WhatsApp outreach.
- **Navigation & Audio (`src/components/Navbar.jsx`)**: Chapter navigation, responsive menu, and an ambient background music toggle.

## Tech Stack

- **Frontend**: React 19, Vite
- **3D / Interactive Scene**: Kage (`@designcodeio/threeui`), Three.js
- **Icons & Telemetry**: `lucide-react`, `react-icons`, `@vercel/analytics`, `@vercel/speed-insights`

## Local Development

```bash
npm install
npm run dev
```

Other available scripts:

```bash
npm run build    # Production build
npm run preview  # Preview production build locally
npm run lint     # Run ESLint
```

To jump straight into the standalone original Kage scene during local development, append `?scene=kage` to the dev URL.

## Credits & Attribution

- **Kage & ThreeUI**: The Kage WebGL temple scene, `KageLandingPage` component, shader/scene architecture, and bundled scene assets are from [ThreeUI Community](https://github.com/MengTo/threeui) (`@designcodeio/threeui`) by Meng To / Design+Code, licensed under the **MIT License** (with Three.js under MIT and the `Onest` font under the SIL Open Font License 1.1).
- **Portfolio Content**: Personal copy, project entries, career timeline, resume, and personal photography/assets are © Diwakar Nagar.

## Contact

- GitHub: [diwakar-web](https://github.com/diwakar-web)
- LinkedIn: [diwakarnagar](https://www.linkedin.com/in/diwakarnagar)
- X / Twitter: [@diwakar_nagar01](https://x.com/diwakar_nagar01)
- Email: [diwakarnagar01@gmail.com](mailto:diwakarnagar01@gmail.com)

