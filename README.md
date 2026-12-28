# Space Portfolio (React + Vite)

An outer-space themed developer portfolio built with React, Vite, HTML5 Canvas, and CSS glassmorphism.

## Features

- **Animated Starfield & Nebula Backdrop**: Interactive HTML5 Canvas starfield with twinkling stars, shooting meteors, and mouse parallax depth.
- **3D-Style Ringed Planet Hero**: Layered Saturn-inspired planet with front/back orbital rings, glowing halo, floating telemetry badges, and interactive tilt.
- **Responsive Sticky Navbar**: Scroll progress bar, active section highlighting, and mobile drawer menu.
- **Mission Control (About & Stats)**: Bio, station coordinates, and metric highlights.
- **Tech Constellation (Skills)**: Three sector cards with glowing proficiency bars.
- **Mission Archive (Projects)**: Category filter pills (`All`, `Full-Stack`, `Frontend`, `AI / Web App`, `Creative`) and an interactive project detail modal (supports `Esc` to close).
- **Flight Log (Experience)**: Illuminated vertical orbital timeline.
- **Subspace Comms (Contact)**: Copy-email button and demo contact form with transmission feedback.
- **Live UTC Mission Clock**: Real-time clock in the footer.

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Customize Your Info

All personal data, stats, skills, projects, experience, and social links live in one file:

- `src/data/portfolioData.js`

Edit `PROFILE`, `STATS`, `SKILL_CLUSTERS`, `PROJECTS`, and `FLIGHT_LOG` to make it yours.

> **Note:** The contact form shows a simulated confirmation message. Connect it to a service like Formspree, EmailJS, or your own backend API to receive real submissions.
