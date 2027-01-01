# Year in Motion 2027

Requires Node.js 20.19 or newer.

    npm install
    npm run dev      # local preview
    npm run build    # creates dist/index.html for hosting

## Backend (Supabase)
1. Create a project, then run supabase/schema.sql in the SQL Editor.
2. Copy .env.example to .env and fill in the Project URL and anon (publishable) key. Never use the service_role or secret key.
3. In Authentication > URL Configuration, set Site URL to where the app runs (http://localhost:5173 while testing).
4. Restart `npm run dev`. Without a .env file the app runs in demo mode.
5. To host on Vercel or Netlify, add the same two variables in the project settings, then update Site URL.
