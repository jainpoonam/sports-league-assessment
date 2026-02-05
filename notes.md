# Delivery notes

## AI tools

- **ChatGPT / Cursor** was used to: review implementation approaches, assist with CSS layout and responsiveness, and break down tasks.
- Core logic, component structure, and API integration were implemented manually.

## Design decisions

- **React SPA** with component-based UI: `LeagueCard` (list + cards) and `BadgeCard` (season badge or empty state).
- **Data:** Leagues fetched once on mount; client-side filter by name and sport type. Badges fetched on league click.
- **Caching:** Badge responses cached in memory with a 5‑minute TTL in `badgeApi.ts` to avoid repeated calls.
- **State:** `useState` as it single page application.
- **Trade-off:** No React Query or advanced UI library so the solution stays minimal and runnable with `npm install && npm run dev`.
