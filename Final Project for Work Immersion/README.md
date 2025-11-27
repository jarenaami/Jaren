# School Information and Announcement System

A simple Next.js 14 web application that centralizes school announcements, news, events, staff directory, and downloadable files. Includes lightweight admin pages (no authentication) for managing all content stored inside JSON files.

## Tech Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- File-based JSON storage inside the `data/` directory

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open `http://localhost:3000` to view the site.

### Available Pages

- `/` – Home overview
- `/announcements`, `/news`, `/events`, `/directory`, `/downloads`
- `/admin` plus subpages for each module

### CRUD APIs

Each module exposes a REST-like endpoint under `/api/<module>` that reads/writes JSON content (e.g., `/api/announcements`). Admin pages use these APIs for create/update/delete actions.

## Static One-Page Version

Need something you can deploy as plain HTML/CSS/JS? Use the `static-site/` folder:

- `static-site/index.html`
- `static-site/styles.css`
- `static-site/script.js`

Upload those three files to any static host (GitHub Pages, Vercel “Deploy Without Git”, Netlify Drop). This version is read-only (no admin CRUD) but mirrors the same content.

## Deployment (Next.js version)

1. Push the repository to GitHub.
2. Create a new project on Vercel and import the repository.
3. Set the framework preset to **Next.js**. No environment variables are required.
4. Deploy – Vercel will install dependencies and build automatically.

## Notes

- JSON files should remain writable on the server. For static hosting (like Vercel), the site will deploy with the latest JSON snapshots, but runtime writes are not persisted. For persistent CRUD in production, host on a Node server or replace JSON storage with a hosted database (e.g., Supabase, PlanetScale, etc.).

