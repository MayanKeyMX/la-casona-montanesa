# La Casona Montañesa: "Hagamos negocios" landing page
Static page in `src/`. `npm run build` pulls the hotel's photos from lacasonamontanesa.com, trims the black side bars, converts them to WebP and writes `dist/`.
- Bookings for 1 to 6 guests open the hotel's own booking page with dates filled in. Groups and events open WhatsApp.
- `vercel.json` sends `noindex` while this is a concept. Remove that header to launch.
