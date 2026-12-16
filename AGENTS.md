<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Project: RoMulti (UI prototype)

- Desktop-style Next.js 16.5 app (App Router, Tailwind v4, lucide-react) — UI language: Bahasa Indonesia, white/emerald theme.
- Entry: `src/components/App.tsx` (client state + mock simulation), views in `src/components/views/`, mock data in `src/lib/data.ts`, settings in `src/lib/settings.ts`.
- `cacheComponents` is on: never call `Date.now()` / `Math.random()` during render in client components — only in effects/handlers.
- Verify: `npx tsc --noEmit` and `npm run lint`. Dev: `npm run dev` (http://localhost:3000).
