# The Lotus Gate

A Sinhala and English wedding invitation website. A lotus gate opens into the invitation: the couple, the date and countdown, parents, venue, programme and an RSVP form.

- `npm install`, then `npm run dev` to run it locally. The Lotus Gate is at `/1`.
- `npm run build` and `npm start` build it and serve the result.
- Names, parents, date, venue and programme are in `src/app/1/invitation.ts`. The countdown uses `date.startsAt`.
- The page is `src/app/1/LotusInvitation.tsx`, with its styles in `src/app/1/lotus.css`.
- Personal guest links for this design: `/1?to=Guest%20Name`.
- To receive RSVPs, follow `scripts/rsvp-apps-script.gs` and put the web app URL in `rsvpScriptUrl`, or set `VITE_GOOGLE_SCRIPT_URL` on the host.

The home page `/` holds a second design, The Monogram Letter, whose guest link generator is at `/admin`.
