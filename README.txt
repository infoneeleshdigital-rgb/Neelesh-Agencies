# Neelesh Agencies: WhatsApp post preview setup

## Files
- `updates.html`: updated Updates page. Replace your deployed Updates page with this file.
- `api/share.js`: Vercel serverless function that reads the published Firestore post and returns server-rendered Open Graph tags.
- `vercel.json`: rewrites `/share/POST_ID` to the serverless function.

## Deploy
1. Put `api/share.js` in the repository's `/api` folder.
2. Put `vercel.json` in the repository root.
3. Replace the deployed Updates page with `updates.html` (keep the filename/path your current site uses for `/updates`; do not blindly rename if your repo uses a different file).
4. Commit and deploy through Vercel.
5. Open a generated share link such as `https://www.neeleshagencies.in/share/bGEXBdRaWF8lsv5mzauX`.

## Requirements
- Firestore document collection: `posts`
- Document must be publicly readable by the Firestore REST API and have `status = "published"`.
- Image field must be `imageUrl` and contain a publicly accessible HTTPS image URL.
- The function uses the existing Firebase project ID `neelesh-agencies`.

## Important
The old `/updates?post=ID` URL is the browser page URL and cannot produce per-post Open Graph metadata from a static HTML page. Share buttons now generate `/share/ID`. The share endpoint serves crawler metadata, then redirects human visitors to `/updates?post=ID`.

WhatsApp caches link previews. After deploying, test a newly generated `/share/ID` URL; an already shared URL may retain its previous preview for some time. If Firestore REST returns 403, adjust Firestore read rules narrowly so only published posts can be read publicly, or use a trusted server-side Firebase Admin SDK deployment with credentials stored as Vercel environment variables. Never expose service-account credentials in frontend code.
