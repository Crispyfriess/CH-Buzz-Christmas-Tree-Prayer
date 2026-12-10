# CLUBHAUS BUZZ - DEC FEST

A small, responsive Christmas prayer tree built with plain HTML, CSS, and JavaScript. The tree grows as prayers are added, while regular baubles decorate its branches. Each zone has a clickable sticky-note board where visitors can browse prayers in a Padlet-style grid. It can be deployed to Vercel as a static site, with an optional Vercel function and Supabase database for shared prayers.

## Prayer storage

Refreshing the page does not randomize or clear prayers. In local preview, prayers are saved in that browser's local storage and remain after refresh, but they are not shared with other browsers or visitors. The Supabase database is not connected until you create a project, run the SQL, and set the Vercel environment variables below. After that, prayers are stored centrally and shared across visitors.

## Run locally

Open `index.html` in a browser. Without the database setup, prayers are saved to that browser's local storage. A few sample prayers appear in a fresh preview.

## Enable shared prayers on Vercel

1. Create a Supabase project and open its SQL Editor.
2. Run the contents of `supabase.sql` to create the table and public read/submit policies.
3. In Vercel, add `SUPABASE_URL` and `SUPABASE_ANON_KEY` as project environment variables. Use the project URL and the public anon key from Supabase settings. Do not use a service role key.
4. Deploy the project to Vercel. Its `/api/prayers` function will then read and save entries in Supabase, so the tree is shared by visitors.

Without those environment variables, the page stays in local demo mode. The Vercel API function responds with a configuration error until the shared database is set up.

Prayer entries are readable by every visitor, as shown in the submission form. The database currently has no moderation or deletion workflow; review the public submission model before inviting a large audience.
