# aji nt3awno (أجي نتعاونو)

A community mutual-aid web app backed by Supabase.

## Files
- `index.html` — Main UI markup and layout
- `styles.css` — Custom styles and animations
- `config.js` — Your Supabase Project URL and anon public key (**edit this file once**)
- `app.js` — App logic (Supabase Auth, real-time sync, CRUD, filtering, Demo Mode fallback)
- `hero.jpg` — Hero illustration
- `schema.sql` — Database tables and Row Level Security (RLS) policies for Supabase

## Quick Start (3 Steps)
1. **Create your tables:** Open Supabase Dashboard → **SQL Editor**, paste the contents of `schema.sql`, and click **Run**.
2. **Add your keys:** Open `config.js` and replace `YOUR_SUPABASE_URL` and `YOUR_SUPABASE_ANON_KEY` with the values from **Project Settings → API**.
3. **Deploy:** Drag and drop this entire folder onto [app.netlify.com/drop](https://app.netlify.com/drop) (or push to GitHub and import into Vercel).

> **Tip:** Until you fill in `config.js`, the app runs in local Demo Mode so you can test the UI without any setup.
