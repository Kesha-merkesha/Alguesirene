# Future Supabase integration

0.1.0 uses localStorage, no account and no server. Keep one character per auth.users.id in a future version.
Use table game_saves (owner_id uuid primary key references auth.users(id), version int, state jsonb, updated_at timestamptz), RLS owner-only for read.
Do not enable client writes to economic balances for multiplayer; implement validated RPCs for buy and collect with server timestamps and row-level locking. Move authoritative catalog into database, then replace localStore with authenticated API adapter. Local saves should be imported only explicitly and validated; never trust them in a shared economy.
