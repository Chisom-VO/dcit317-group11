# services/

These files are the **contract between frontend and backend**. Pages never talk
to Supabase directly; they call a function here.

- Frontend owner: calls these functions from pages and decides what they return to the UI.
- Backend owner: makes sure the tables, storage buckets and security policies these
  functions rely on exist (see `backend/supabase/`).

If you change a function's name or what it returns, tell the other person.

While Supabase isn't configured, the functions return data from `sampleData.js`
so the UI can be built and tested straight away.
