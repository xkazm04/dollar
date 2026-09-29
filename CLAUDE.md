# Dollar Store - Portfolio Signpost Page

## Project Overview

**Dollar Store** is a portfolio signpost page showcasing a collection of affordable AI-powered applications. The concept is "Premium tools, accessible price" - a brand identity for multiple app products.

## Tech Stack

- **Framework**: Next.js 16.0.6 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # Reads ?view= and mounts LandingShell
│   ├── layout.tsx        # Root layout with metadata
│   ├── globals.css       # Global styles and Tailwind config
│   └── features/
│       ├── Cinema/       # Default view: projection booth (fused contest winner A/1 + B/1)
│       ├── MainTitle/    # Alternative view: cut-paper title sequence (contest A/3)
│       ├── TheCut/       # Alternative view: trailer + NLE timeline (contest B/3)
│       └── Nebula/       # Legacy theme, no longer mounted
├── components/
│   ├── landing/
│   │   ├── LandingShell.tsx  # Mounts one view, keeps ?view= in the URL
│   │   ├── ViewTabs.tsx      # Header tab switch, themed per view via --tabs-* CSS variables
│   │   └── views.ts          # View ids, LandingViewProps, social links
│   ├── concepts/NeuralNetwork.tsx  # Legacy theme, no longer mounted
│   └── ui/                         # Legacy switchers/social links, no longer mounted
└── data/
    └── projects.ts        # Project data (10 apps + 5 featured) - the single source for every view
```

## Landing views (current)

The landing page has three switchable views (`?view=cinema|title|cut`). Each owns its whole
screen, including its header, where it renders the `tabs` prop it receives from the shell.
Each view keeps its code inside its own feature folder: CSS Modules, `next/font` in `fonts.ts`,
imperative animation in hooks that clean up on unmount (the shell unmounts a view on switch),
and intros that play once per session. Never name a file `layout`, `page`, `route`, `loading`,
`error`, `template` or `not-found` under `src/app/`, because the App Router reads them as route files.

The views came from a design contest (`.contest/`, git-ignored). The owner's bar for this page:
visually dominant, nested layers, custom illustrative elements, soft motion, and a composition
that holds from 1280x800 to 2560x1440.

The sections below describe the legacy Nebula / Neural themes.

## Design Concepts

### 1. Nebula (Cosmic Theme)
- Deep space background (#050508)
- 100 twinkling stars (avoiding center zone)
- 4 cosmic dust clouds at corners
- Aurora borealis effect at top/bottom edges
- 15 drifting particles
- Orbit focus aura (vignette effect highlighting main content)
- Rotating orbit rings with accent dots

### 2. Neural (Blueprint Theme)
- Dark background (#0a0a12)
- Dynamic architectural blueprint grid (scales to screen size)
- Technical annotations (A-01, B-12, etc.)
- Dimension lines with measurements
- Compass rose, scale bar, revision cloud
- Neural pulse waves from center
- Connection lines with traveling data pulses

## Orbit Modes

### Full Mode (10 Projects)
- All 10 apps displayed in circular orbit
- Icon-based nodes (96px for Nebula, 100px for Neural)
- Smaller orbit radius (380px Nebula, 420px Neural)

### Featured Mode (5 Projects)
- 5 selected apps (Vibeman, FA, Hyper, Canvas, GOAT)
- Text-based nodes showing project.name (160x80px)
- Larger orbit radius (420px Nebula, 450px Neural)
- Better spacing, more readable text

## Project Data

Each project has:
- `id`: Unique identifier
- `name`: Full name
- `shortName`: Short display name
- `description`: Project description
- `icon`: Lucide icon component
- `status`: "live" | "development"
- `progress`: 0-100 for development projects
- `url`: Link for live projects
- `gradient`: Tailwind gradient classes
- `accentColor`: Hex color for accents

### Current Projects
1. **Vibeman** (Dev 72%) - Automated software development manager
2. **FA** (Dev 45%) - Invoice management
3. **Hyper** (Live) - Interactive adventure story creator
4. **Nexus** (Dev 28%) - Universal API gateway for AI models
5. **Sentinel** (Dev 15%) - AI security monitoring
6. **Canvas** (Dev 55%) - Generative design studio
7. **Vaai** (Dev 38%) - Conversation analytics
8. **GOAT** (Dev 62%) - Multi-cloud orchestration
9. **Flux** (Dev 20%) - Real-time data pipeline builder
10. **Spark** (Dev 48%) - AI content generation suite

## Key Features

### Orbital Node Behavior
- Solid backgrounds (no transparency) for better visibility
- z-20 layering ensures nodes always appear above background
- Grayed out + grayscale filter for in-development projects
- Green pulse indicator for live projects
- Progress arc displayed when development project is selected

### Center Display
- Shows "DOLLAR STORE" brand when no project selected
- Shows project details, description, screenshot placeholder when selected
- Progress bar for development projects
- "Launch" button for live projects

### Background Optimization
- Stars/particles avoid center zone (38% radius exclusion)
- All background elements use reduced counts for performance
- GPU-accelerated animations with `willChange: "transform"`
- Dynamic screen scaling for Neural blueprint grid

## UI Controls

- **Theme Switcher** (bottom center): Toggle between Nebula and Neural
- **Orbit Mode Switcher** (bottom right): Toggle between All (10) and Featured (5)
- **Social Links** (top right): LinkedIn and X icons
- **Close Button** (top center): Appears when project selected

## Running the Project

```bash
npm install
npm run dev     # Development server
npm run build   # Production build
npm run start   # Start production server
```

## Design Decisions

1. **Solid node backgrounds**: Changed from semi-transparent to solid to prevent background "bleeding through" and ensure readability

2. **Orbit aura in Nebula**: Added vignette effect to draw attention to main content area and fade out distracting background elements

3. **Dynamic blueprint scaling**: Neural background now calculates grid based on actual viewport dimensions for consistent coverage on any screen

4. **Center zone exclusion**: Stars, particles, and clouds no longer render in the central area where main content displays

5. **Featured mode text nodes**: Larger text-based nodes without icons allow for more impactful display of project names with fewer items

## Future Enhancements

- Add actual project screenshots/logos
- Implement real URLs for live projects
- Add more project details on selection
- Consider mobile responsiveness (currently desktop-first)
