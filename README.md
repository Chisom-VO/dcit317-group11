# Campus E-Learning & Resource Sharing Hub

DCIT317 Group 11. A web app where students and lecturers share lecture notes, slides and past questions, organised by course code.

**MVP features (4 weeks):** separate student and lecturer logins, PDF/slide upload and download with lecturer verification, course-code repository by department, level and semester, search, and a low-bandwidth "data saver" mode with compressed PDFs.
**Out of scope:** live video, payments.

## Stack (all free)

| Part | Tool | Why |
|---|---|---|
| Frontend | [React](https://react.dev) + [Vite](https://vite.dev) (JavaScript) | Named in our proposal; Vite is the simplest way to start a React app |
| Backend, database, logins, file storage | [Supabase](https://supabase.com) free plan | Named in our proposal; gives us Postgres, Auth and Storage without writing or hosting a server |
| Hosting (week 4) | Vercel or Netlify free plan | Deploys the `frontend` folder straight from GitHub |

## Who owns what

| Folder | Owner | What's in it |
|---|---|---|
| `frontend/` | Frontend member (GitHub: `Chisom-VO`) | Pages, components, styling, calling the services |
| `backend/` | Backend/database member | Database tables, security rules, storage buckets, sample data, PDF compression |
| `frontend/src/services/` | **Shared** | The functions that talk to Supabase. Change them together. |

Rest of the team: testing pages and logging bugs as GitHub Issues, collecting sample notes and past questions, report and slides.

## Project layout

```
frontend/
  src/
    lib/supabaseClient.js     connection to Supabase (the only place it's set up)
    context/                  who's logged in, data saver on/off
    services/                 auth, courses, resources (upload/download/verify), search
    components/               Navbar, ProtectedRoute, ResourceCard, ...
    pages/
      auth/                   Login, Signup
      dashboard/              Student and Lecturer dashboards
      resources/              BrowseCourses, CourseResources, ResourceViewer, Upload, VerifyQueue
      search/                 Search
backend/
  supabase/migrations/        001_schema.sql, 002_policies.sql, 003_storage.sql
  supabase/seed.sql           sample departments and courses
  scripts/compress-pdf.sh     makes small PDFs for data saver mode
```

Files with `TODO` comments are placeholders to fill in.

## Running the frontend

You need [Node.js](https://nodejs.org) 20 or newer (LTS is fine) and Git.

```bash
git clone https://github.com/chisom-vo/dcit317-group11.git
cd dcit317-group11/frontend
npm install
npm run dev
```

Open the link it prints (usually http://localhost:5173).

The app runs **without Supabase** at first: pages show sample courses and resources so you can build the UI straight away. To connect to the real database:

1. Copy `frontend/.env.example` to `frontend/.env.local`
2. Paste in the Project URL and anon key from the backend owner
3. Restart `npm run dev`

`.env.local` is git-ignored. Don't commit keys.

## Setting up the backend

See [`backend/README.md`](backend/README.md).

## Working together

1. Pull before you start: `git pull`
2. Make a branch per feature: `git checkout -b feature/upload-page`
3. Commit small and often, then push and open a pull request
4. The other person glances at it and merges

Each person's commits are the record of who built what, so commit under your own GitHub account.

## Four-week plan

| Week | Frontend | Backend |
|---|---|---|
| 1 | Layout, login/signup pages, course browsing | Supabase project, run migrations, seed courses |
| 2 | Upload page, dashboards | Auth roles, storage rules, lecturer verification |
| 3 | Search, viewer, data saver mode, speed check (< 3s load) | Compressed PDFs, search tuning, duplicate checks |
| 4 | Deploy to Vercel/Netlify, fix pilot bugs | Load real courses and seed content, monitor |
