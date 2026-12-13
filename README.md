# Cashier app (offline PWA)

1. Upload these files to a GitHub repo (Settings > Pages > main, root). Open the https page once online.
2. Install: phone = Share > Add to Home Screen (iPhone Safari) or menu > Install app (Android Chrome). Computer = install icon in the Chrome/Edge address bar. After that it works offline.
3. Admin keys: open <your-site>/#admin, press the keys button, copy the public key, paste it so the line reads `const PUB='{...the key...}';` (single quotes around it) in index.html, commit. Back up the private key (it only lives in that browser).
4. Before selling, set `const DEMO=false` in index.html to remove the Demo button.
5. Phone-camera-to-computer linking does not work here (it needs a server). The device's own camera and USB laser scanners do.
Data is stored in each browser. Clearing browser data erases it.

## Phone camera -> computer (Vercel)
1. Import this repo into Vercel (Framework: Other). It serves index.html and the api/scan.js function.
2. In the Vercel project: Storage > create an Upstash Redis database (free plan) and connect it to the project. Redeploy.
3. Test: on the computer press the camera button, then the phone-link button; on the phone open the same Vercel site, tap the phone button and type the 6-digit code.
Untested by the author. If the link button says it is unavailable, the database is not connected.

## Admin page (private)
The customer app has no admin code. The admin page is the separate file admin-b527da3309.html. Keep its address secret, open it only in your own browser (the same one where you made your keys), and never press the key-creation button again.
