# Doodle Rocket

A one-thumb, sketchbook-style arcade game inspired by Flappy Bird, with an original rocket, art and sound. It is an installable progressive web app that works offline.

## Play
- Tap (or press Space) to thrust through the asteroid gates.
- Collect stars and spend them on ships in the hangar.
- Grab the magnet to pull stars in.
- Medals at 10, 20, 35 and 50 gates.

## Run locally
```sh
python3 -m http.server 3000 --directory public
```
Open http://localhost:3000. Service workers need `localhost` or HTTPS.

## Deploy to Vercel
1. In Vercel, choose **Add New > Project** and import this repository.
2. Leave the settings as they are (`vercel.json` supplies them) and deploy.

Or from the command line: `npx vercel --prod`.

## Install
- **Android and desktop Chrome/Edge:** tap **Install app** on the start screen.
- **iPhone and iPad:** open in Safari, tap **Share**, then **Add to Home Screen**.

## Files
| Path | Purpose |
| --- | --- |
| `public/index.html` | The game |
| `public/manifest.webmanifest` | App name, icons, display mode |
| `public/sw.js` | Offline cache |
| `public/icons`, `public/splash` | App icons and iOS launch screens |
| `vercel.json` | Hosting settings and headers |

Scores, stars and ships are saved in the browser on each device.

Fonts: Caveat and Patrick Hand, under the SIL Open Font License (see `public/fonts`).
