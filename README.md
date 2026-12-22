# Urban Heights Hotel

Install Node.js 22.12+ with npm. Open a terminal in the extracted folder containing package.json and run:

    npm ci
    npm run dev

Open the local URL printed by Vite. Run npm run build to create a production build.

For reservations, configure VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local for your Supabase project. The database migrations are in supabase/migrations. No database credentials or guest records are included.
