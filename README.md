# Menisa Mall Directory

A React and Vite mall directory with account registration, email confirmation, and a mall floor map.

## Run locally

Use Node.js 22.13 or newer. In PowerShell, from this folder:

```powershell
npm.cmd install
npm.cmd run dev
```

The account API creates `data/accounts.sqlite` automatically. New accounts require an email confirmation link before they can sign in.

## Configure confirmation email

The API sends confirmation messages using SMTP. Create a private `.env` from the example:

```powershell
Copy-Item server/.env.example server/.env
```

For Gmail, use these settings in `.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=youraddress@gmail.com
SMTP_PASSWORD=your-16-character-google-app-password
EMAIL_FROM="Menisa <youraddress@gmail.com>"
APP_URL=http://localhost:5173
```

Replace `youraddress@gmail.com` with your Gmail address. Google requires 2-Step Verification before you can create an App Password. Create one from your Google Account's App Passwords page and put that code in `SMTP_PASSWORD`; do not use your usual Gmail password. Google explains this requirement in [Gmail Help](https://support.google.com/mail/answer/185833?hl=en).

Save `.env` in the `server/` folder, then restart `npm.cmd run dev`. Register with an email address you can access and check its Inbox and Spam folders for the confirmation message. Keep `.env` private and never commit it. `APP_URL` must match the browser address where the frontend runs (default: `http://localhost:5173`).

If SMTP is missing or delivery fails, registration displays an error and does not create an account. Confirmation links are never shown on the site.

## Shop hours and offers

Store names, verified offers, and holiday notes are a research snapshot checked on 3 December 2026 in `src/data/stores.ts`. Hover over a map region to see the mall's published daily hours (10:00–22:00); a tenant may publish different hours. Select a region to open its details and source links. Offers and stock can change, so the linked retailer terms take precedence.

Some labels in the supplied floor-plan SVG do not match Iulius Mall Cluj's current official directory. Those entries are marked in their details; the underlying map artwork has not been redrawn.

## Indoor navigation

After signing in, choose a starting shop and a destination. Clicking a shop also sets the destination and opens its details. Close the details to see the route. The floor plan and GPS controls live in `src/components/`, the Dijkstra graph in `src/components/gps/`, and store listings in `src/data/`.
