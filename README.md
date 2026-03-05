# Pocket Space Museum

An interactive 3D space exploration experience. Explore launch, planets, stars, and beyond in a playful, teachable WebGL environment.

## Features

- **Four chapters:** Launch, Planets, Stars, Beyond — each with its own 3D scene and short, readable space facts
- **Orbit & zoom:** Drag to rotate the camera, scroll to zoom; optional auto-rotate when no chapter is selected
- **Animated scenes:** Rocket and launch pad with smoke, orbiting planet system, twinkling star cluster, spinning galaxy portal
- **Full-sky starfield:** Dense white stars in a sphere around the scene so the galaxy is visible from any angle
- **Minimal UI:** Chapter pills and an optional story panel; 3D space stays the focus
- **Responsive:** Layout and story panel tuned for desktop and mobile

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for dev and build
- **Three.js** via **@react-three/fiber** and **@react-three/drei** for 3D

## Getting started

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

Open the dev server URL (e.g. `http://localhost:5173`) in the browser.

## Project structure

```
src/
├── main.tsx              # App entry
├── App.tsx                # Canvas + overlay shell
├── App.css                # Global and UI styles
├── rooms/
│   ├── config.ts          # Chapter ids, order, titles
│   └── content.ts         # Copy and accents per chapter
├── three/                 # 3D scene
│   ├── Scene.tsx          # Lights, fog, starfield, rooms, orbit controls
│   ├── Room.tsx           # Single chapter room (wall, portal, label)
│   ├── Background.tsx     # Floating particles + starfield
│   ├── ClickCameraRig.tsx # Camera focus on chapter click
│   ├── OrbitingHalo.tsx   # Decorative orbital rings
│   ├── LaunchPad.tsx      # Rocket + smoke (Launch)
│   ├── OrbitingPlanets.tsx# Mini solar system (Planets)
│   ├── StarCluster.tsx    # Twinkling stars (Stars)
│   └── GalaxyPortal.tsx   # Spinning galaxy (Beyond)
└── ui/
    └── Overlay.tsx        # Top bar, chapter pills, story panel
```

## Customization

- **Copy and facts:** Edit `src/rooms/content.ts` for headlines, learn/fun-fact text, and accent colors per chapter.
- **Chapter order or titles:** Update `src/rooms/config.ts`.
- **SEO:** Meta tags and title live in `index.html`; set `og:image` to an absolute URL when deploying.

## License

MIT
