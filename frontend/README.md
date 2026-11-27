# Wedding Invitation — Frontend

Frontend for the Wedding Invitation project. Lives in `frontend/` so the root folder stays free for other project parts (for example, a future `backend/`).

## Stack

- Next.js 16 (App Router, `src/` directory)
- React 19
- TypeScript (strict mode)
- Tailwind CSS 4 (via `@tailwindcss/postcss`)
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

Empty folders hold a `.gitkeep` file so Git tracks them. Delete it once the folder has real files.

## Imports

Use the `@/*` alias for anything under `src/`:

```ts
import { formatDate } from "@/utils/format-date";
```
