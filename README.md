# Trailtype website

The landing page for Trailtype. Plain
HTML and CSS with one small script (`typing.js`, the example at the top): no
build step, no trackers, and nothing loaded from
other sites. Open `index.html` to preview it.

GitHub Pages serves the root of `main` (Settings › Pages › Deploy from a branch).

## Domain

https://trailtype.app, set in Settings › Pages and in the `CNAME` file. The DNS
records are at Cloudflare and must stay on "DNS only". With a new domain, also
change the addresses at the top of `index.html`.

## When there is a public download

In `index.html`:

* add a "Download for Mac" button (`class="button"`) before the status line, with the link to the disk image,
* remove "In development for Mac. There is no public download yet.",
* check that the example (real output of build 28d8123, 25 December 2026) still matches the release, and change the note under it,
* add the macOS version to "What you will need", once it's tested.

## Licence

The font in `fonts/` is Schibsted Grotesk, under the [SIL Open Font License](fonts/OFL.txt).
