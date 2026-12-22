# ClassRank (Phase 1 foundation)

## Architecture
Browser (React) talks to Supabase Auth and to PostgreSQL protected by Row Level Security.
Sensitive actions (grading, publishing) will run in Edge Functions, because anything in the browser can be edited by its user.
Blockchain (Phase 5) will store only a hash of finalized results.

## Folder structure ([later] = not created yet)
    classrank/
      index.html  vite.config.js  package.json  .env.example  .gitignore
      src/
        main.jsx  index.css
        components/  SampleBoard.jsx
        pages/       Landing.jsx
        lib/         supabase.js  ranking.js
        features/    [later] auth, competitions, exam, leaderboard
        layouts/     [later] student, organizer, admin
      supabase/
        migrations/  001_profiles.sql
        functions/   [later] grade-submission, publish-results
        test_profiles.sql
      contracts/     [later]

## Run it (Node >=22.22.0)
    cd classrank
    npm install
    npm run dev          # open http://localhost:5173
    npm run build        # production check

## How these were created from scratch
    npm i react react-dom react-router lucide-react @supabase/supabase-js
    npm i -D vite @vitejs/plugin-react tailwindcss @tailwindcss/vite

## Supabase setup
1. Create a project at supabase.com.
2. SQL Editor: run supabase/migrations/001_profiles.sql once.
3. Copy .env.example to .env.local. Fill in the Project URL and the publishable key (from the project's API settings).
4. Restart npm run dev.

Never put the secret or service_role key in a VITE_ variable: those are visible to everyone.

## Decisions worth knowing
- The role lives in the database and users have no permission to change it.
- RLS limits which rows you see; column grants limit which fields you can edit.
- Students can read only their own profile. The leaderboard will later expose just the public fields of published results.
