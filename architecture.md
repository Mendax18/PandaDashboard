# Pandata architecture and design

## Architecture

Pandata is a React 19 + TypeScript client served by Vite through the existing Express runtime. The public page lives at `/`, while the decision observatory lives at `/app`. Real MetaDAO and treasury data flows through the existing tRPC routers and verified fallback records. Recharts provides accessible chart layers; Tailwind CSS 4 and the existing CSS motion language provide presentation.

## Design language

- **Movement:** Minimal Data Desk with an Obsidian/Navy editorial surface.
- **Principles:** Source-first hierarchy, generous negative space, restrained motion, and high-signal orange accents.
- **Color philosophy:** Navy/near-black keeps the interface quiet; orange marks brand actions and verified attention states; semantic chart tones remain reserved for data meaning.
- **Layout:** A single reading column on the public intro, expanding into structured observatory panels only after the user enters `/app`.
- **Signature elements:** Pandata wordmark, fine rules, compact mono labels, and evidence-attached charts.
- **Interaction:** Primary actions are direct and legible; transitions use opacity and transform within 180–250ms where possible and honor reduced-motion preferences.
- **Typography:** Space Grotesk for display hierarchy, DM Sans for explanatory copy, and IBM Plex Mono for metadata and controls.
- **Brand essence:** Decision intelligence for ownership projects, built for people who need signal with context. Precise, calm, observant.
