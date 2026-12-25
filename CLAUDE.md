# KimeClub

Public website and student portal for Kime Karate Club, the demo club. It is the first deployment of the Tatami club-site codebase, meant to be redeployed for other clubs on their own domains, so club identity (name, colours, logo, copy, coaches) comes from the `clubs` row and its `theme`, not from hardcoded values.

## Commands

- `npm install` then `npm run dev` to run locally (needs `.env`, see `.env.example`)
- `npm run build` type-checks (`tsc -b`) and builds. Run it before every push: a type error breaks the deploy.
- `npm run lint` runs oxlint. There are no automated tests.

## Stack

React 18, TypeScript (strict), Vite, React Router 7, TanStack Query, Tailwind 4, Supabase (Postgres, Auth, Row Level Security).

## Working rules

- Small fixes go straight to `main`. Hristo has approved this for the Tatami projects.
- Keep commits small, with a plain one-line message describing what changed for the user.
- Never put a service-role key or any other secret in a `VITE_*` variable or in the repo. Only the Supabase anon key and the Paddle client token belong in the client.
- All four Tatami repos share one Supabase project. The schema, RLS policies, migrations and Edge Functions live in the `TatamiHub` repo under `supabase/`. A change that needs a new column or policy is a new numbered migration there, not an edit here.
- Data access goes through hooks in `src/hooks/` (one per table or feature, built on TanStack Query). Add to the matching hook before querying Supabase from a component.
- User-facing text lives in `src/i18n/locales/bg.json` and `en.json`. Bulgarian is the default. Add every new string to both files.

## Where things are

- `src/pages/Landing.tsx` and `src/components/landing/`: the public landing page (hero, schedule, coaches, gallery, news, contact).
- `src/hooks/useClub.ts`: finds the club by domain, or by `VITE_CLUB_SLUG` in local dev.
- `src/pages/app/`: student area. `src/pages/admin/`: coach and owner panel.
- `vite.config.ts` holds the PWA manifest. `public/sitemap.xml` and `robots.txt` are for search engines.
- Many hooks and components here have a newer twin in `TatamiApp`. When fixing a bug in shared logic, check whether the other repo has the same bug.

## Sibling repos

- `icakii/Tatami`: marketing and ordering site (tatamistudio.net)
- `icakii/TatamiApp`: the one member app for every club, at `/<club-slug>/...`
- `icakii/KimeClub`: public club website for the demo club, Kime Karate Club
- `icakii/TatamiHub`: internal admin hub, plus the shared database and Edge Functions

