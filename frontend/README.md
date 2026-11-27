# Wedding Invitation — Frontend

Frontend for the Wedding Invitation project. Lives in `frontend/` so the root folder stays free for other project parts (for example, a future `backend/`).

## Stack

- Next.js 16 (App Router, `src/` directory)
- React 19
- TypeScript (strict mode)
- Tailwind CSS 4 (via `@tailwindcss/postcss`)
- Motion (`motion/react`) for animation
- Lenis for smooth scrolling
- `next/font/google` for font optimization
- ESLint 9 (flat config, `eslint-config-next`)
- npm

## Requirements

- Node.js 20.9 or newer
- npm

## Scripts

Run these from the `frontend/` folder:

| Command             | What it does                                  |
| ------------------- | --------------------------------------------- |
| `npm install`       | Install dependencies                          |
| `npm run dev`       | Start the dev server on http://localhost:3000 |
| `npm run build`     | Create a production build                     |
| `npm run start`     | Serve the production build                    |
| `npm run lint`      | Run ESLint                                    |
| `npm run typecheck` | Generate route types and run `tsc --noEmit`   |

## Folder structure

```
frontend/
├── public/
│   ├── images/          Static images
│   ├── icons/           Static icons
│   └── fonts/           Self-hosted font files
├── src/
│   ├── app/             App Router routes, root layout, global styles
│   ├── components/
│   │   ├── ui/          Small reusable UI primitives
│   │   ├── layout/      Page structure (header, footer, sections)
│   │   └── shared/      Components reused across features
│   ├── data/            Static content and config data
│   ├── hooks/           Custom React hooks
│   ├── lib/             Library setup and integrations
│   ├── types/           Shared TypeScript types
│   └── utils/           Pure helper functions
├── eslint.config.mjs
├── next.config.ts
├── postcss.config.mjs
└── tsconfig.json
```

Folders that are still empty hold a `.gitkeep` file so Git tracks them. Delete it once the folder has real files.

## Editing content

All couple-specific content lives in [`src/data/wedding.ts`](src/data/wedding.ts): names, monogram, dates, invitation card wording, events, venue, hashtag, photos, music and credits. Edit only that file to change the site. It currently holds dummy data.

- **Dates:** `"YYYY-MM-DDTHH:mm:ss+05:30"` (24-hour time, India offset).
- **Photos:** put files in `public/images/scenes/` and change the `src`, `width` and `height` values under `images`.
- **Music:** put an MP3 in `public/audio/` and change `music.src`. It starts when the guest taps the seal, because browsers block sound before a tap.
- **Credits:** the photos and music are free Creative Commons files that require a credit. The `credits` list in the data file is shown in the footer. Update it whenever you swap a file.
- **Colours:** the `@theme` block in [`src/app/globals.css`](src/app/globals.css).
- **Fonts:** [`src/lib/fonts.ts`](src/lib/fonts.ts).
- **Gold lattice pattern:** [`public/images/textures/jaali.svg`](public/images/textures/jaali.svg).
- **Before sharing:** set `site.url` to the real address so WhatsApp link previews work.

### How the page works

- **Opening** ([`Gate.tsx`](src/components/shared/Gate.tsx)): emerald palace gates with a gold rosette that draws itself. A tap starts the music, light pours through and the gates swing open. Timings are the constants at the top of the file.
- **Hero** ([`HeroScene.tsx`](src/components/shared/HeroScene.tsx)): full-screen photo with a slow zoom, gold-foil names, floating gold dust ([`GoldDust.tsx`](src/components/shared/GoldDust.tsx)), and depth that follows the cursor or phone tilt.
- **Invitation**: the message lights up word by word as you scroll.
- **Countdown**: live flip digits.
- **Events**: on large screens the section pins and the cards glide sideways; on phones and tablets they are a swipe deck. Tap a card to flip it for details and calendar buttons.
- **Venue**: full-width photo that opens like a curtain, then the details and map.
- **Everywhere**: smooth scrolling (Lenis), a gold progress line, gold sparkles on every tap ([`TapSparkles.tsx`](src/components/shared/TapSparkles.tsx)), and a music button. Animations respect the reduced-motion setting.

### Asset sources

| File | Source | Licence |
| ---- | ------ | ------- |
| `public/images/scenes/lake-sunset.webp` | [Udaipur, India, Sunset on Lake Pichola](https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Sunset_on_Lake_Pichola.jpg), Vyacheslav Argenberg | CC BY 4.0 |
| `public/images/scenes/palace-dusk.webp` | [City Palace at dusk](https://commons.wikimedia.org/wiki/File:City_Palace_at_dusk_(51728934155).jpg), Kandukuru Nagarjun | CC BY 2.0 |
| `public/audio/sitar-yaman.mp3` | [Sitar sample, Raga Yaman](https://commons.wikimedia.org/wiki/File:Sitar_sample_yaman.ogg), Tito Dutta | CC BY-SA 3.0 |

The images were resized to WebP and the track was converted to MP3, with a fade-in and volume levelling.

## Imports

Use the `@/*` alias for anything under `src/`:

```ts
import { formatLongDate } from "@/utils/date";
```
