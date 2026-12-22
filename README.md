# Trailtype website

The landing page for [Trailtype](https://github.com/cogwal/trailtype). Plain
HTML and CSS with one small script (`typing.js`, the example at the top): no
build step, no trackers, and nothing loaded from
other sites. Open `index.html` to preview it.

GitHub Pages serves the root of `main` (Settings › Pages › Deploy from a branch).

## When the domain is ready

1. Settings › Pages › Custom domain: enter it. GitHub adds a `CNAME` file here.
2. Point the DNS at GitHub as that page explains, then turn on Enforce HTTPS.
3. In `index.html`, change the address in `og:image` to the new domain.

## When Trailtype is released

In `index.html`:

* the "Follow on GitHub" button becomes "Download for Mac", with the link to the disk image,
* remove "In development for Mac. There is no download yet.",
* replace the example with real output from the release, and remove the note under it,
* add the macOS version to "What you will need", once it's tested.

## Licence

The font in `fonts/` is Schibsted Grotesk, under the [SIL Open Font License](fonts/OFL.txt).
