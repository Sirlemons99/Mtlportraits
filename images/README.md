# Photo reference

Every image slot on the site now has a real photo in it. This file is a map of
what's where, so future swaps are easy — replace the file at a given path with
a new one of a similar aspect ratio, and it appears automatically. No code
changes needed unless you're changing which *section* a photo appears in.

## `images/hero/`

| File | Used as |
|---|---|
| hero.jpg | Full-bleed homepage hero, behind the headline. Plays the "developing" reveal on load (starts blurred/dim, sharpens in). Currently the engagement/beach embrace shot. |

## `images/portfolio/` — "Selected Work" (homepage)

Shown in the homepage's `#work` section only — not the same files as the
portfolio grid below. Captions were intentionally left off these per request;
each still carries real `alt` text for screen readers.

| File | Shown as |
|---|---|
| selected-01.jpg | Engagement ring, close-up on hand |
| selected-02.jpg | Green dress, bamboo garden |
| selected-03.jpg | Black sequin dress, studio |
| selected-04.jpg | Two children, playful |
| selected-05.jpg | Poolside profile, red braids |
| selected-06.jpg | Child in fuzzy hood, B&W |
| selected-07.jpg | Car taillight detail |
| selected-08.jpg | Boy shouting, Nike shirt, B&W |
| selected-09.jpg | Wedding shoes + ring flat lay, B&W |
| selected-10.jpg | Ear + earring macro |
| selected-11.jpg | Woman reaching toward camera, golden hour, lake |
| selected-12.jpg | Chairlift landscape |

## `images/portfolio/` — "All Work" grid (portfolio.html)

Nine of these also appear in the 3D "tilt-in" gallery at the top of
portfolio.html (see `js/gallery-scroll.js`) — update that markup too if you
swap out one of the nine it references.

| File | Category | Caption on page |
|---|---|---|
| engagement-01.jpg | Engagement | Beach Embrace |
| engagement-02.jpg | Engagement | The Ring |
| engagement-03.jpg | Engagement | Forehead to Forehead |
| engagement-04.jpg | Engagement | Reach |
| editorial-01.jpg | Editorial | Evening Editorial |
| editorial-02.jpg | Editorial | In the Driver's Seat |
| editorial-03.jpg | Editorial | Studio Light |
| editorial-04.jpg | Editorial | Double Exposure |
| editorial-05.jpg | Editorial | Morning Silhouette |
| editorial-06.jpg | Editorial | Quiet Gaze |
| editorial-07.jpg | Editorial | Taillight |
| editorial-08.jpg | Editorial | Joyful Shout |
| editorial-09.jpg | Editorial | Ready |
| editorial-10.jpg | Editorial | Detail |
| editorial-11.jpg | Editorial | Above the Trees |
| editorial-12.jpg | Editorial | Airborne |
| editorial-13.jpg | Editorial | The Entrance |
| editorial-14.jpg | Editorial | A Toast |
| editorial-15.jpg | Editorial | Slow Dance |
| editorial-16.jpg | Editorial | On the Floor |
| editorial-17.jpg | Editorial | Underpass |
| editorial-18.jpg | Editorial | Skyward |
| editorial-19.jpg | Editorial | Reflection |
| portrait-01.jpg | Portrait | Garden Portrait |
| portrait-02.jpg | Portrait | Poolside |
| portrait-03.jpg | Portrait | Afternoon Light |
| portrait-04.jpg | Portrait | Profile |
| portrait-05.jpg | Portrait | Unfiltered |
| portrait-06.jpg | Portrait | Golden Hour |
| portrait-07.jpg | Portrait | Expecting |
| portrait-08.jpg | Portrait | Holding Space |
| portrait-09.jpg | Portrait | Class of 2024 |
| portrait-10.jpg | Portrait | Under the Arch |
| portrait-11.jpg | Portrait | Pop Off |
| portrait-12.jpg | Portrait | Soft Light |
| portrait-13.jpg | Portrait | New Parents |

The `data-filter`/`data-category` values on the "All Work" filter buttons and
each `<figure>` in `portfolio.html` must stay in sync if you recategorize a
photo — e.g. moving a photo from Portrait to Editorial means updating both its
file's category here and its figure's `data-category` attribute.

## `images/portfolio/feature-desktop.jpg` + `feature-mobile.jpg`

The homepage's scroll-reveal moment between the portfolio grid and About
(captioned "013"). Currently both slots hold the same photo (bare feet on wet
sand) — swap in a tighter mobile crop of the same shot if the framing looks
off on small screens. Drives a scroll-linked effect (see `.scroll-hero` in
`css/style.css` and the matching block in `js/main.js`): the image starts
clipped to a small centered window, zoomed in, and expands to fill the screen
as you scroll past it.

## `images/about/`

| File | Used as |
|---|---|
| studio-portrait.jpg | Used on both the homepage "Photographer" teaser and the About page. Currently an editorial profile portrait with a prism light effect — not confirmed to be a literal self-portrait of Larry, so its alt text and captions describe the image rather than claiming it's him. Update the alt text if you swap in an actual portrait of Larry/Manuel. |
