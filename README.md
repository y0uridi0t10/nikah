# NIKAH invitation (static)

No database, no RSVP.

- Edit names, date, venue, maps link and message in `lib/event.ts`.
- Link-preview image: `public/preview.jpg` (WhatsApp uses it).
- Music: add a licensed `public/music.mp3` (button hides itself if missing).
- Deploy: push to GitHub, import in Vercel. The preview URL uses the Vercel production domain
  automatically; if you use a custom domain, set `NEXT_PUBLIC_SITE_URL=https://yourdomain`.
- Local: `npm install && npm run dev`
