/* Primal Impulse site content.
   Edit this file to add tracks or events. Nothing else needs to change.

   Tracks
     title       shown on the card
     type        "original", "remix" or "edit"
     of          remixes only: "Artist - Song". Leave "" to show a plain "Remix" tag
     cover       square WebP, about 600px, in assets/covers/
     spotify     link, or "" to hide the button
     soundcloud  link, or "" to hide the button
     download    link to the free download, or "" to hide the button

   Set (the one featured DJ set)
     title       shown under the player
     youtube     the video ID: the part after youtu.be/ or after watch?v=
     poster      16:9 WebP in assets/sets/, shown until the visitor presses play

   Events
     date       "YYYY-MM-DD"
     name        event name, or null for a show that cannot be announced yet
                 (a null name can still have a venue and map; without a venue
                 the row says the venue is not disclosed)
     venue       optional: venue name and city, shown under the event name
     map         optional: map link for the venue; turns the venue into a link
     tickets     optional: link to buy tickets; shows a Tickets button until the
                 show is over. Leave it out when there is no link yet
   Past events move to "Past shows" on their own the day after. */

window.PI = {
  tracks: [
    {
      title: "APTerror",
      type: "remix",
      of: "",
      cover: "assets/covers/apterror.webp",
      spotify: "https://open.spotify.com/track/4Eqv4ZfHrcklZlUhXrbWx9",
      soundcloud: "https://soundcloud.com/primalimpulsedj/apterror",
      download: "",
    },
    {
      title: "Imperial March",
      type: "remix",
      of: "",
      cover: "assets/covers/imperial-march.webp",
      spotify: "https://open.spotify.com/track/13xb5fk5J5y9AnwUgEbiAH",
      soundcloud: "https://soundcloud.com/primalimpulsedj/imperial_march",
      download: "https://github.com/primalimpulse/primal-impulse-downloads/releases/download/tracks/Primal-Impulse-Imperial-March-Extended-Mix.flac",
    },
    {
      title: "Bad Guy",
      type: "remix",
      of: "",
      cover: "assets/covers/bad-guy.webp",
      spotify: "https://open.spotify.com/track/7xqiJafoGskmfTovEdlBEy",
      soundcloud: "https://soundcloud.com/primalimpulsedj/bad_guy",
      download: "https://github.com/primalimpulse/primal-impulse-downloads/releases/download/tracks/Primal-Impulse-Bad-Guy-Extended-Mix.flac",
    },
    {
      title: "Zaag This Party",
      type: "remix",
      of: "",
      cover: "assets/covers/zaag-this-party.webp",
      spotify: "",
      soundcloud: "https://soundcloud.com/primalimpulsedj/zaagthisparty",
      download: "https://github.com/primalimpulse/primal-impulse-downloads/releases/download/tracks/Primal-Impulse-Zaag-This-Party-Extended-Mix.flac",
    },
    {
      title: "TOTO DE LOCA",
      type: "remix",
      of: "",
      cover: "assets/covers/toto-de-loca.webp",
      spotify: "",
      soundcloud: "https://soundcloud.com/primalimpulsedj/toto_de_loca",
      download: "https://github.com/primalimpulse/primal-impulse-downloads/releases/download/tracks/Primal-Impulse-TOTO-DE-LOCA-Uptempo-Remix-Extended-Mix.flac",
    },
    {
      title: "Colors",
      type: "edit",
      cover: "assets/covers/colors.webp",
      spotify: "",
      soundcloud: "",
      download: "https://github.com/primalimpulse/primal-impulse-downloads/releases/download/tracks/Primal-Impulse-Colors-Extended-Kick-Edit.flac",
    },
    {
      title: "The End of Tusa",
      type: "edit",
      cover: "assets/covers/the-end-of-tusa.webp",
      spotify: "",
      soundcloud: "",
      download: "https://github.com/primalimpulse/primal-impulse-downloads/releases/download/tracks/Primal-Impulse-The-End-of-Tusa-Extended-Mix.flac",
    },
  ],

  set: {
    title: "Fruit Madness LIVE | D9 Barcelona 2026",
    youtube: "dnShkwFV5jA",
    poster: "assets/sets/fruit-madness-d9.webp",
  },

  events: [
    { date: "2026-05-23", name: "Bass in the Parking", venue: "Montmeló, Barcelona, Spain" },
    { date: "2026-07-18", name: "Pólvora Hardcore", venue: "Terminal Zero, Barcelona, Spain" },
    { date: "2026-08-15", name: "Pólvora Hardcore", venue: "Born2B, Barcelona, Spain" },
    { date: "2026-10-03", name: "Hardstyle Takeover", venue: "D9 Aribau, Barcelona, Spain" },
    {
      date: "2027-01-05",
      name: "Hardstyle Takeover",
      venue: "9D9, Barcelona, Spain",
      map: "https://maps.app.goo.gl/LgERadMEQQeJFj8o6",
      tickets: "https://site.fourvenues.com/en/primal-impulse/events/hardstyle-takeover-05-01-2027-X121",
    },
    {
      date: "2027-01-09",
      name: "La Primera Batalla",
      venue: "Sala Vols, Tarragona, Spain",
      map: "https://maps.app.goo.gl/1uh84EqtmUTWtEyz9",
      tickets: "https://site.fourvenues.com/es/la-primera-2/events/la-primera-09-01-2027-CLE4",
    },
    {
      date: "2027-01-30",
      name: "A Nightmare in MadHouse",
      venue: "Ultraclub Millennium, Girona, Spain",
      map: "https://maps.app.goo.gl/xNRNxMbnnuceCWsV8",
      tickets: "https://shop.weeztix.com/572403d5-13e9-4d00-8bdc-0ae1d8094154/tickets",
    },
  ],
};
