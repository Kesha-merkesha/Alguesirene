# Alguesirène 0.1.0

Single-player coral garden in Next.js App Router, React, CSS, SVG.
## Run
Node 20.9+, npm install, npm run dev. Open http://localhost:3000.
npm test verifies game rules. npm run build produces static out/. On Vercel import this repository using Next.js preset; no secrets required for 0.1.0.

## Economy
Edit lib/economy.mjs: starting fish, initial corals, prices, outputs, cycle length in seconds, cap in cycles. All parameters are provisional. Starts with 1000 fish and one bronze coral. No income in fish yet, because recipes/market are out of scope. Coins cannot be spent yet.
Time measured by timestamps, no simulated or accelerated clock. Offline production is capped. Collection preserves partial cycle unless capacity was reached. Local clock is trusted in this single-player prototype.
## Modules
lib/economy.mjs — catalog; lib/game.mjs — pure actions and validation; lib/storage.mjs — browser persistence adapter; components — UI. Journal supports JSON export/import and reset. Data saves automatically per browser; no cloud sync yet. Supabase future integration notes in supabase/README.md.
