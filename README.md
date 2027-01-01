# The Engineering Journey

The portfolio of Muhammad Shoaib Tippu, set as a printed book. Next.js, TypeScript, Tailwind CSS and three.js.

    npm install
    npm run dev        # http://localhost:3200
    npm run build && npm start

## Before publishing

Copy `.env.example` to `.env.local` and fill in:

- `RESEND_API_KEY`: delivers letters from the contact form. Without it the form says that the letter was not sent.
- `LETTER_FROM`: a sender on a domain verified at Resend.
- `NEXT_PUBLIC_SITE_URL`: the public address, used for link previews.

## Publishing on GitHub Pages

`.github/workflows/pages.yml` builds and publishes the site on every push to `main`. The address is https://shoaibtippu.github.io/, which needs the repository to be named `shoaibtippu.github.io`.
Setting `PAGES_URL` is what makes a build static (into `out/`). GitHub Pages only serves files, so there the contact form opens the visitor's own email app instead of sending the letter. `RESEND_API_KEY` is not used.

## Where things are

- `lib/cv.ts`, `lib/process.ts`: every fact and most of the text. `lib/terminal.ts`: the terminal's answers.
- `components/chapters`: one file per chapter.
- `components/book`: pages, chapter openers, the portrait, and `engine.ts`, the only 3D (cover, page turns, letter).
- `components/ink`: `pen.ts` draws with a hand-made line; `plates.tsx` holds every illustration.
- `public/images/shoaib-tippu.jpg`: the photograph, a plain 4:5 crop of `assets/portrait-source.jpg`.

## Checks

    npm run typecheck && npm run lint
    node scripts/check.mts                                             # terminal answers
    node scripts/shoot.mjs review/features 1440 scripts/features.json  # every feature, with the site running
    node scripts/shoot.mjs review/after 390 scripts/spots.json         # screenshots
