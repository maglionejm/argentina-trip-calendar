# Argentina trip calendar

A shared calendar for a trip to Argentina in December 2026 and January 2027.
Two people sign in and see the same events: title, type, date, times,
location, booking reference and notes.

- The page is a static site hosted on GitHub Pages.
- The events live in a free Supabase database, behind a sign-in.

## What each event can do

- **Address.** Tap it to open the place in Google Maps; **Directions** starts
  a route from where you are.
- **Booking reference.** **Copy** puts it on the clipboard for check-in forms.
- **Link and cost.** A booking page or ticket link, and what it cost in ARS,
  USD or EUR. **All events** adds the costs up.
- **Details.** Web addresses and phone numbers in the text become links, so a
  phone number can be called with one tap.
- **Flights.** A title with a flight number, such as `AR 1672 to Bariloche`,
  gets a **Flight status** link.
- **Add to calendar** saves the event as a file for the phone's own calendar
  (times are Argentina time). **Calendar file** at the bottom does the same
  for every event at once.
- **Share** sends the event's details through WhatsApp, mail or any other app
  on the phone. **Duplicate** starts a new event from an existing one.
- **Undo.** Deleting shows an **Undo** button for a few seconds.

The page also shows what is next, searches and filters under **All events**,
and keeps a copy of the events on the phone so they can be read with no
connection (changes need a connection).

## What is private and what is not

- **The page address is public.** GitHub only offers private Pages sites to
  organizations on Enterprise Cloud. Anyone who finds the link sees a sign-in
  box and nothing else.
- **The events are private.** They are never in this repository. The database
  only returns them to someone signed in with one of the two emails you list
  in `setup.sql`.
- `config.js` holds the project address and its publishable key. Those are
  designed to be public, so this repository can be public (free GitHub Pages).

## Security notes

- **The only key in this repository is the publishable key**, and it has to
  be here: a static page has no server to hide it on, and the browser needs
  it to reach the project. On its own it grants nothing. Without a sign-in
  the database refuses every read and write of the events.
- **Never commit** the `secret` / `service_role` key, the database password,
  the two account passwords, the real emails, or a file from **Export
  events**. `.gitignore` blocks the export file and common credential files,
  and GitHub push protection rejects pushes that contain known secret formats.
- **Keep `setup.sql` with the example emails.** Put the real ones in only
  when pasting it into the Supabase SQL editor.
- **Use long, unique passwords** for the two accounts. They are the lock on
  the events.
- The page sets a content security policy: it runs only its own scripts,
  loads only its own styles and fonts, and connects only to Supabase.
- If the publishable key ever needs replacing, create a new one under
  **Project Settings → API Keys**, put it in `config.js`, and delete the old
  one.

## Step 1: create the database (about 10 minutes)

Supabase's menus change now and then; the names below may differ slightly.

1. Create a free account at https://supabase.com and make a new project.
   Any name, any region (São Paulo is closest to Argentina).
2. Open **SQL Editor**. Paste the contents of `setup.sql`, replace the two
   example emails (they appear twice) with yours and your wife's in lower
   case, and run it.
3. Open **Authentication → Users → Add user → Create new user**. Create one
   user for each of you with those same emails and a password each, with
   **Auto confirm user** ticked.
4. Open **Authentication → Sign In / Providers** and turn off
   **Allow new users to sign up**, so nobody else can create an account.
5. Open **Project Settings → API Keys** (or the **Connect** button). Copy the
   **Project URL** and the **publishable** key (older projects call it the
   **anon public** key) into `config.js`.
   Do not use the `secret` or `service_role` key.

### Already set up before links and costs existed?

Open **SQL Editor**, paste the contents of `upgrade-1.sql` and run it. Nothing
already saved is touched. Until then the calendar works as before and simply
does not offer the link and cost fields.

## Step 2: publish on GitHub Pages

1. Create a new **public** repository on GitHub, for example `argentina-trip`.
2. Upload everything in this folder, keeping the `vendor` folder and its
   `fonts` folder (**Add file → Upload files**, drag the files and the folder
   in), or use git:

   ```
   git init
   git add .
   git commit -m "Trip calendar"
   git branch -M main
   git remote add origin https://github.com/YOUR-USER/argentina-trip.git
   git push -u origin main
   ```
3. Open **Settings → Pages**, choose **Deploy from a branch**, branch `main`,
   folder `/ (root)`, and save.
4. After a minute or two, open `https://YOUR-USER.github.io/argentina-trip/`,
   sign in, and send the link to your wife.

## Good to know

- **Free plan pause.** Supabase pauses free projects after about a week with
  no activity. If sign-in stops working after a quiet spell, open the Supabase
  dashboard and resume the project; the data is kept.
- **Backups.** **Export events** at the bottom of the page downloads all
  events as a file. **Import events** adds the events from such a file, so
  importing the same file twice creates duplicates.
- **On the phone's home screen.** In Safari use **Share → Add to Home
  Screen**; in Chrome use **⋮ → Add to Home screen**. It then opens like an
  app. The first time, sign in again there.
- **The copy kept on the phone.** After signing in, the events are also stored
  on that phone so they can be read without a connection. **Sign out** removes
  that copy, so sign out on any phone that is not yours.
- **Language.** The page is in English and Spanish. It starts in the phone's
  language; the button at the top switches it and the choice is remembered on
  that device.
- **Dates.** Events have to fall between 1 December 2026 and 31 January 2027.
  "Today" is the date in Argentina, whatever time zone the phone is in.
- **Changing a password.** Do it in the Supabase dashboard under
  **Authentication → Users**.
- **Changing who has access.** Edit the emails in the rule: in the SQL editor,
  run `drop policy "Only the two of us" on public.events;` and then the
  `create policy` block from `setup.sql` with the new emails.
- `vendor/supabase.js` is Supabase's official browser library
  (`@supabase/supabase-js` 2.119.2, MIT licence), and `vendor/fonts` holds the
  two typefaces (Bricolage Grotesque and Instrument Sans, SIL Open Font
  Licence). Both are included so the page loads nothing from a third party;
  the only outside connection is to your own Supabase project.
