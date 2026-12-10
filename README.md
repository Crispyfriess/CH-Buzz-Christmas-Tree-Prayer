# CLUBHAUS BUZZ - DEC FEST

A small, responsive Christmas prayer and wishlist tree built with plain HTML, CSS, and JavaScript. The tree grows as notes are added, while regular baubles decorate its branches. Visitors can share a prayer or a Christmas wish, enter their own zone, then browse all notes together in a card wall with zone labels. It can be deployed to Vercel as a static site, with a Vercel function and Supabase database for shared notes.

## Prayer storage

Refreshing the page does not randomize or clear notes. In local preview, notes are saved in that browser's local storage and remain after refresh, but they are not shared with other browsers or visitors. The Supabase database is not connected until you create a project, run the SQL, and set the Vercel environment variables below. After that, prayers and wishes are stored centrally and shared across visitors.

## Run locally

Open `index.html` in a browser. Without the database setup, notes are saved to that browser's local storage. A few sample prayers and wishes appear in a fresh preview.

## Enable shared prayers on Vercel

1. Create a Supabase project and open its SQL Editor.
2. Run the contents of `supabase.sql` to create the table and public read/submit policies. If you already ran an earlier version, run the updated SQL again to add the `kind` field for wishes and allow free-text zones; existing rows remain marked as prayers.
3. In Vercel, add `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` as project environment variables. Use the Project URL and publishable key from Supabase Settings → API Keys. The app also accepts the older anon key through `SUPABASE_ANON_KEY`. Never use a secret or service role key.
4. Deploy the project to Vercel. Its `/api/prayers` function will then read and save entries in Supabase, so the tree is shared by visitors.

Without those environment variables, the page stays in local demo mode. The Vercel API function responds with a configuration error until the shared database is set up.

Prayer entries are readable by every visitor, as shown in the submission form. The database currently has no moderation or deletion workflow; review the public submission model before inviting a large audience.
