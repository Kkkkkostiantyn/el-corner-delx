# El Córner d'Elx — website

Static website for El Córner d'Elx, a sports bar in Elx. Plain HTML, CSS and JavaScript, with no build step.

## Files
- `index.html`: the page.
- `app.js`: menu tabs, match calendar, sport filters and the booking form. The menu, prices, dietary tags and match list are near the top of the `Component` class.
- `assets/`: the logo and the favicon.

## Booking form
At the top of `app.js`, set `BOOKING_WHATSAPP` (for example `34600111222`) or `BOOKING_EMAIL`. Bookings then open WhatsApp or email with the details filled in.

## Deploy on Vercel
Import this repository in Vercel and choose **Framework preset: Other**. Leave the build command and output directory empty. Every push to `main` redeploys the site.

## Languages
The site opens in Spanish. Visitors can switch to English with the ES / EN buttons in the header, and the site remembers their choice. You can also link straight to a language with `?lang=en` or `?lang=es`. The page text is written in English, and the Spanish translations are in the `ES` dictionary in `app.js`.
