# Primal Impulse website

## Project
Primal Impulse is a Barcelona duo playing rawstyle, uptempo, hardstyle and hardcore (always name all four styles, in that order): Joan Gracia (the pineapple) and Dario Marinello (the banana). Tone: absurd, comedic rave parody. They take the music seriously, not themselves. The site is a hub for music, free downloads, DJ sets, events, bookings and social links. English only.

Read `index.html`, `css/style.css` and `README.md` before changing anything. The repo is the source of truth.

## Hard rules
- Stack: plain HTML, CSS, vanilla JS. No framework, build step, npm or backend. Must work on GitHub Pages and via `python3 -m http.server`.
- Colours: only #000000, #ffffff, #ff6e00, #01b308, #ffe135. Tints via alpha only. Tokens are at the top of `css/style.css`.
- Fonts: Bowlby One (titles), Barlow Semi Condensed 500/700 (everything else), self-hosted in `assets/fonts/`. No other fonts, no font CDNs.
- No third-party requests on page load, with one agreed exception: the GoatCounter script (`gc.zgo.at/count.js`, site `primal-impulse.goatcounter.com`, cookieless) at the end of every page. YouTube/Spotify/SoundCloud embeds are click-to-load. No cookie banner should ever be needed.
- Brand logos: allowed only as square icon buttons (`.btn--icon`) using each brand's official single-colour mark in white, unaltered. Used for the Spotify and SoundCloud listen links on track cards (paths in `js/main.js`) and the four social links in the hero and Contact (SVG sprite at the top of `index.html`). Every icon button needs an `aria-label` and a `title`.
- `assets/mascot.svg` is the official mascot. Do not redraw or recolour it without asking.
- Only list tracks and events the band has supplied. Never invent tracks, credits, dates, venues or links. Ask when something is missing.
- Never use the em dash character (U+2014) in code, copy, comments or commit messages.
- Accessibility floor: visible keyboard focus, real alt text, `prefers-reduced-motion` respected, works at 375px wide.
- Motion (`--beat: 0.4s`, 150 BPM, all timings are multiples of it): the hero has one entrance on load, a swaying disco ball, slow disco lights, a mascot that grooves gently all the time and nods smoothly on hover (one nod every two beats, eased, never snappy), and a kick (headbang plus a burst of palette-coloured bits) when the mascot is clicked or tapped. Five quick pokes or the Konami code rains mascots. Outside the hero: the genre ticker under it, a scroll progress line on the nav, and small hover reactions only (track covers, set poster, nav mascot, the mascots guarding secret events, 404 mascot). No scroll-reveal animations, nothing that flashes or strobes, and everything is off for `prefers-reduced-motion`.
- Design principle: a clean dark stage where the fruit misbehaves. The hero is the one chaos moment; other sections stay quiet and disciplined. No uppercase eyebrow labels, no monospace data labels, no arrows on buttons.
- Cache busting: `css/style.css`, `js/data.js` and `js/main.js` are linked with `?v=N`. Bump N in all three HTML files whenever one of them changes, or returning visitors can get new HTML with an old cached file.
- Safari: SVG files used in `<img>` must keep `width` and `height` on the root element, and never size a child with `height: 100%` inside an `aspect-ratio` box.
- Commits: Conventional Commits. Do not push without asking.
- Verify every change at 375px, 820px and 1440px wide before calling it done.
- Be direct: if a request is a bad idea, say so and why.

## Data design
One file, `js/data.js`, loaded as a classic script (not a module, so it works from `file://` and allows comments):

```js
window.PI = {
  tracks: [
    { title: "", type: "original",            // or "remix" or "edit"
      of: "",                                 // remixes only: "Artist - Song"
      cover: "assets/covers/x.webp",
      spotify: "", soundcloud: "", download: "" },
  ],
  set: { title: "", youtube: "VIDEO_ID", poster: "assets/sets/x.webp" },   // the one featured set
  events: [
    { date: "2026-12-04", name: null },       // null name renders as a secret row: mascots and padlocks hiding the name
    { date: "", name: "", venue: "", map: "", tickets: "" }, // venue, map link and tickets link are optional
  ],
};
```

- Track card: square cover, title, Original, Edit or "Remix of X" tag, a square icon button for each listen link that exists, Download button hidden while `download` is empty.
- Music is split by `type` into Originals, Remixes and Edits groups (in `data.js` order); a group with no tracks is hidden.
- Covers: WebP, about 600px square, lazy-loaded, in `assets/covers/`.
- Set: one featured YouTube video. Poster is a self-hosted 16:9 WebP in `assets/sets/`; the youtube-nocookie iframe is only created when play is pressed.
- Events: ISO dates. "Today" is computed in Europe/Madrid. An event stays upcoming through its whole day, then moves to "Past shows" automatically. Upcoming sorted ascending, past descending. Empty upcoming list shows a prompt to book us. An upcoming event with a `tickets` URL shows a Tickets button (`.btn--small.btn--primary`, opens in a new tab); it is never shown on past shows or without a supplied link.
- Downloads are GitHub Release assets in `primalimpulse/primal-impulse-downloads` (release tag `tracks`, files named `Primal-Impulse-Title-Mix.flac`). The site only stores URLs. To add one: `gh release upload tracks FILE --repo primalimpulse/primal-impulse-downloads`, then set `download` in `js/data.js`.
- A `<noscript>` fallback points to the social links.

## Steps (one at a time, stop for approval after each)
1. Done: sticky nav, poster-style hero, footer.
2. Done: Music section plus `js/data.js` and `js/main.js`
3. Done: Sets (latest YouTube session, click-to-load) and Events
4. Done: About and Contact (booking email: primalimpulsedj@gmail.com)
5. Done: `press.html` (bio, photos and logos from `assets/press/`; tech rider and longer bios still to come)
6. Done: GoatCounter, Open Graph tags and `assets/og.jpg`, `404.html`, Lighthouse pass. The site lives in the repo `primalimpulse/primalimpulse.github.io` and GitHub Pages serves `main` at https://primalimpulse.github.io/, so pushing is the deploy. If a custom domain is added later: add `CNAME` and update the canonical and `og:` URLs in `index.html` and `press.html`.

## Still missing (ask, do not guess)
- Original "Artist - Song" for each remix (cards show a plain "Remix" tag until then)
- Download file for APTerror; press kit content (longer bios, tech rider); domain name
