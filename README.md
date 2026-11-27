# TechCamp 2026

A responsive landing page and three-step registration demo for a fictional coding bootcamp at Tour & Taxis in Brussels on March 14–16, 2026. Built for the UI/UX master class with React, Tailwind CSS, and Vite.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Open the local URL Vite prints. For a production build and local preview:

```sh
npm run build
npm run preview
```

## Try the demo

- Browse the three workshop tracks and four coach profiles, then expand a question in the FAQ.
- Select **Register now** to enter a name, email, and phone number. Pick a track, review or edit your details, then confirm. Opening registration from a track card preselects that track.
- Use **Tab** and **Shift+Tab** to move through controls, arrow keys to change the selected track, and **Escape** to close the registration dialog. Focus returns to the control that opened it.

The dates, event details, and coaches are fictional. The visual assets were generated for this project. Registration uses React state in the current tab and clears the entered details when the dialog closes. The contact address is an example address.
