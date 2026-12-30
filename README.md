# The Monogram Letter

A wedding invitation website. An envelope opens, and the couple's initials unfold into the invitation, followed by a countdown, locations and an RSVP form.

- `npm install`, then `npm run dev` to run it locally and `npm run build` to build it.
- Names, parents, date, venues and phone numbers are in `src/invitation.ts`. The countdown uses `date.startsAt`.
- The initials are drawn as an SVG in `src/Monogram.tsx`; change them there for another couple.
- The page title and link preview are in `index.html`, and the preview image is `public/og-image.jpg`.
- To receive RSVPs, follow `scripts/rsvp-apps-script.gs` and put the web app URL in `rsvpScriptUrl`.
- Personal guest links: `/Guest%20Name`. The link generator is at `/admin`.
