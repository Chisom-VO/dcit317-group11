# Backend (Supabase)

**Owner: backend/database member**

We don't run our own server. [Supabase](https://supabase.com) (free plan) gives us:

| Need | Supabase feature | Our file |
|---|---|---|
| Database | Postgres | `supabase/migrations/001_schema.sql` |
| Student / lecturer logins | Auth | trigger in `001_schema.sql` creates a `profiles` row with the role |
| Who can see / change what | Row Level Security | `supabase/migrations/002_policies.sql` |
| PDF & slide files | Storage buckets | `supabase/migrations/003_storage.sql` |
| Sample courses | | `supabase/seed.sql` |
| Compressed PDFs (data saver) | | `scripts/compress-pdf.sh` |

## First-time setup (about 15 minutes)

1. Create a free account at supabase.com and click **New project**. Pick the region closest to Ghana (e.g. EU West / London).
2. Open **SQL Editor**, paste each file below, and click **Run**, in this order:
   1. `supabase/migrations/001_schema.sql`
   2. `supabase/migrations/002_policies.sql`
   3. `supabase/migrations/003_storage.sql`
   4. `supabase/seed.sql`
3. Go to **Authentication > Sign In / Providers > Email**. For easier testing, turn off "Confirm email" (turn it back on before the pilot).
4. Go to **Project Settings > API** and send the frontend owner the **Project URL** and the **anon public** key (privately, not in the repo). Never share the `service_role` key.
5. In **Project Settings > Team**, invite the frontend owner so you can both see the dashboard.

The migration files were checked against a plain Postgres 16 database. Run them once on a fresh project: running a file twice will error on policies that already exist.

## Tables

- `departments`: e.g. Computer Science
- `courses`: course code, title, department, level (100 to 400), semester (1 or 2)
- `profiles`: one per user, with `role` = `student` or `lecturer`
- `resources`: one per uploaded file; `status` is `pending`, `verified` or `rejected`
- Views `courses_view` and `resources_view` join these so the frontend gets plain columns like `course_code`.

## Changing the database

Add a new file such as `migrations/004_add_bookmarks.sql` rather than editing old ones once they've been run, and tell the frontend owner if a column the frontend uses changes (see `frontend/src/services/`).

## Your TODO list

- [ ] Decide how lecturer accounts get verified (right now anyone can pick "lecturer" at sign up)
- [ ] Stop users editing their own `role` in `profiles`
- [ ] Tighten the storage download policy to verified files only
- [ ] Compute `file_hash` on upload for duplicate prevention
- [ ] Compressed copies for data saver mode (`scripts/compress-pdf.sh`, then automate if time allows)
- [ ] Load real course codes for the pilot departments into `seed.sql`
