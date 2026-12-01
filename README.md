# ★ Starbro

A screenwriting and story-sharing web app built with **Next.js (App Router)** and **Supabase** where writers can publish scripts, dialogues, and scenes, showcase a monthly winner banner, and read full entries inside an authenticated view with user watermarks and basic browser copy/print deterrents.

## Features

* **Winner of the Month Banner & Feed (`app/page.js`):** Highlights the latest entry marked `is_winner = true` and displays recent submissions (`script`, `dialogue`, `scene`) using the `script_previews` SQL view (up to a 300-character preview).
* **Authentication (`app/login/page.js`, `components/Nav.js`):** Supports email/password sign-up and login via Supabase Auth, plus sign-out from the top navigation bar.
* **Upload Entries (`app/upload/page.js`):** Lets signed-in writers submit a title, category (`script`, `dialogue`, or `scene`), and text body (`minLength={50}`) to the `scripts` table.
* **Protected Reader (`app/script/[id]/page.js`):** Requires an authenticated session to view full submissions, renders an angled watermark containing the viewer's email, and applies basic browser deterrents (`user-select: none`, blocking copy/cut/context menu/drag, and hiding `.reader` under `@media print`).

## Tech Stack

* **Framework:** Next.js 14 (App Router), React 18
* **Backend & Auth:** Supabase (`@supabase/supabase-js`, PostgreSQL, Row Level Security)
* **Styling:** Custom CSS (`app/globals.css`)

## Project Structure

```text
star-bro/
├── app/
│   ├── globals.css
│   ├── layout.js
│   ├── page.js
│   ├── login/
│   │   └── page.js
│   ├── upload/
│   │   └── page.js
│   └── script/
│       └── [id]/
│           └── page.js
├── components/
│   └── Nav.js
├── lib/
│   └── supabase.js
├── supabase/
│   └── schema.sql
├── .env.local
├── .gitignore
└── package.json
```

## Getting Started

### Prerequisites

* **Node.js** (LTS recommended, e.g., Node 22+) and **npm**
* A **Supabase** project

### 1. Set Up Supabase

1. Open your project in the Supabase Dashboard.
2. Go to **SQL Editor → New query**, paste the contents of `supabase/schema.sql`, and run it to create:
   * The `scripts` table with Row Level Security (RLS) enabled and policies for authenticated reads and inserts.
   * The `script_previews` view with `SELECT` granted to `anon` and `authenticated` roles.
3. Go to **Authentication → Providers → Email** and configure email confirmation as needed for testing.
4. Go to **Project Settings → API** and copy your **Project URL** and **anon public** key.

### 2. Configure Environment Variables

Create or edit `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=[https://YOUR-PROJECT.supabase.co](https://YOUR-PROJECT.supabase.co)
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-PUBLIC-KEY
```

### 3. Install Dependencies & Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Scripts

* `npm run dev` — Starts the local Next.js development server
* `npm run build` — Creates the production build
* `npm run start` — Runs the production server

## Important Notes

* **Content protection limits:** Browser event blocks (`onCopy`, `onCut`, `onContextMenu`, `onDragStart`), `user-select: none`, `@media print` rules, and watermarks deter casual copying or printing, but they are client-side measures rather than full DRM.
* **Featuring a winner:** New submissions default to `is_winner = false`. Update `is_winner` to `true` in Supabase (Table Editor or SQL Editor) to feature an entry on the home banner.
