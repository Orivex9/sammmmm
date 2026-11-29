# AFTERDARK — IIIT Bhopal Lost & Found

A mysterious, dark-themed, responsive campus lost-and-found board with:
- Searchable Lost / Found feed
- Item detail pop-ups
- Report form (posts persist in the current browser using localStorage)
- QR message generator and printable sticker
- Student/course details displayed at the top

## Run locally
Open `index.html` in a browser. QR generation loads QRCode.js from a CDN, so an internet connection is needed for that feature.

## Publish with GitHub Pages
1. Create a new GitHub repository.
2. Extract this ZIP and upload **all files inside the folder** (not the ZIP itself) to the repository root.
3. Commit the files to the `main` branch.
4. Open **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. Wait for GitHub Pages to publish the site.

## Important notes
- This is a front-end demo. Reports are saved only in the browser that submitted them; they are not shared with other students. A shared campus-wide board needs a backend/database and moderation.
- Starter entries are sample/demo entries. Replace or remove them in `script.js` before publishing.
- Do not post phone numbers, full ID-card details, passwords, or other sensitive information. Coordinate returns in a public campus location.
- The student details requested for the header are included in `index.html`. GitHub Pages makes the site publicly accessible, so remove them if you do not want them public.
