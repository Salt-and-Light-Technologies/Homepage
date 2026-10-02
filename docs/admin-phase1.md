# Admin operations frontend

`/admin/*` now contains Dashboard, Agents, Leads, Companies, Approvals, Activity, Blog and Settings. Signed-in users need explicit owner-managed Supabase administrator membership. The UI fails closed when the separate backend cannot verify access; database policies remain authoritative for blog and operations.

The owner confirmed that existing blog/Auth/Storage and operations share project `nnkibguknflcdrredzcp`. Keep the existing Supabase browser configuration. Add `VITE_OPERATIONS_API_URL` for the separate Vercel backend. Keep Resend secrets server-only in the existing frontend contact function. No public source, styles or assets were changed beyond enabling `/admin/*` routing; blog deletion now requires a returned deleted row so denied/zero-row deletes remain visible. The editor fetches full post content before editing.

All executable migrations, owner provisioning, canonical configuration/setup instructions, exact local/check/commit/push commands, Vercel steps and rollback guidance live in the sibling repository:

- `../Homepage-Backend/docs/phase1-setup.md`
- `../Homepage-Backend/docs/phase1-verification.md`
- `../Homepage-Backend/supabase/migrations/`

The old frontend `supabase-setup.sql` is a non-executable pointer. Do not apply the prior staged frontend migration. Existing posts/images/public reads and `/api/contact` are retained.

```sh
npm ci
npm test
npm run build
npm run dev
```

Populate `.env.local` from `.env.example` first for real local use. Backend `npm run dev` runs on port 3001 and frontend Vite on 5173. The reusable mocked browser test is `tests/browser.mjs`; follow the backend setup document's temporary Playwright installation and fake-config instructions to run it. Live Supabase/Vercel checks remain outstanding. No autonomous research, agent execution, fabricated lead data or operations email exists in Phase 1.
