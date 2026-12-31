# Maruti & Kaveri — 3D Engagement Invitation (v5 · Easy Song Pack)

## Files Included
- `index.html` — Complete 3D WebGL invitation, royal temple doors, upgraded info cards, bilingual English/Kannada UI, and Spotify-style music player.
- `song-config.js` — Simple 1-file config for your song filename, English/Kannada title, artist, optional cover image, and YouTube fallback ID.
- `vercel.json` — Adds `Referrer-Policy: strict-origin-when-cross-origin` for YouTube embeds on Vercel.
- `PUT-YOUR-SONG-HERE.txt` — Quick folder reminder showing where to drop `song.mp3`.

## Add Your Song (No Code Changes Needed)
1. Save your audio file (you have permission to use) as **`song.mp3`** (lowercase, no spaces, ideally 3–8 MB at 128–192 kbps).
2. Drop **`song.mp3`** right into this root folder beside `index.html` and `song-config.js`.
3. *(Optional)* Open `song-config.js` to customize the English/Kannada **title**, **artist**, **coverArt** (e.g. `cover.jpg`), or **mp3File**.
4. Redeploy the folder to Vercel (or push to your connected GitHub repo) and hard-refresh (`Ctrl+Shift+R`).

## How Playback Priority Works
1. **Local `song.mp3`** — If present beside `index.html`, plays immediately inside the Spotify-style player and **keeps the mini YouTube box hidden** (works on Vercel and local `file://` preview).
2. **YouTube Fallback (`w7eReCd3HtE`)** — Loads inside a compact corner frame only if `song.mp3` is missing (and `useYouTubeFallback: true`).
3. **Built-in Mangala Melody** — Starts automatically if YouTube refuses embedding (e.g., error `101` / `150`) or times out.
