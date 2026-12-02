# MO7Events site — project rules

## UI work: always use UI UX Pro Max

For every change that affects how the site looks, feels, moves or is interacted with
(new pages, sections, components, layout, colour, typography, motion, media, forms),
invoke the `ui-ux-pro-max:ui-ux-pro-max` skill first and follow its guidance.
This rule stays in force until the project owner says otherwise.

## Design system (keep)

- Colours: obsidian `#09090A`, ivory `#F3F0EB`, charcoal `#1A1A1D`, burgundy `#681626`,
  stone `#898584`, crimson = MO7 logo red `#DC343C`.
- Fonts: Outfit (display), Manrope (body), IBM Plex Mono (labels).
- Original theme CSS: `src/original/index.css`. Motion is off site-wide except inside `.allow-motion`.

## Content

- Services: `src/data/services.ts` (4 main services), sub-services: `src/data/subServices.ts`.
- Photos: `public/media/2026/NN.webp` (`src/data/media.json`, built by `scripts/import-media.mjs`).
- Videos: `public/media/video/<id>.mp4` (`src/data/videos.json`, built by `scripts/encode-videos.mjs`).
