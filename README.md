# Splash Page

Gets people who love superhero films, shows and games to read their first comic, then keeps them reading.

## Run it

```bash
npm start
```

Then open http://localhost:4173. There is nothing to install or build. You can also open `site/index.html` directly.

```bash
npm test
```

## Where things are

- `site/data.js`: the catalogue. Titles people love, 25 comics on 5 paths, and the reason each title leads to a book. The made-up friends used by the tests are in `test/samples.js`.
- `site/library.js`: more comics, characters, publishers and teams, reading orders taken from videos (each one credited), the covers on the home page, and `P1.now`, which sets what the home page features. Update `P1.now` when the next big film arrives.
- `site/more.js`: the second shelf of comics, a page for each film, show and game (`P1.screens`), moods for the filters, and our own Batman, X-Men and Avengers orders.
- `site/social.js`: saves to the reader's Claude account and shares with other readers, when the app is opened as a Claude artifact. Anywhere else it does nothing and data stays in the browser.
- `site/engine.js`: the rules (search, lists, reading pasted video descriptions, recommending, path order, finishing, review locks, year totals). No page code, covered by `test/`.
- `site/covers.js`: which books have a real cover. The images aren't in this repository. Run `npm run covers` to download them to `site/covers/`. They belong to their publishers. Get permission or a licensed source before a public launch.
- `site/art.js`: an original drawing and palette for each book, shown when a book has no cover image.
- `site/app.js`, `site/app.css`: the interface.

## What is not real yet

- Real friends work only inside the Claude artifact, for people who can edit it: the owner's organization, or people invited by email as editors. Anyone else sees an invitation instead of friends. A public launch needs its own accounts and server.
- The review lock is only a page rule: a friend's reviews reach the browser before the page hides them. A server must enforce it.
- News about friends shows in the app only. There are no emails or phone notifications.
- Lists from videos are made by pasting the video's chapters or description. Pulling them in automatically needs a server and a YouTube Data API key.
- "Popular starter comics" is our own selection, not real reading data.
- Issue counts, age notes and moods were written from memory. Check them before launch.
- The privacy and house rules page is a plain draft, not legal advice.
- "Get the book" links open a search or a home page. They don't check whether a book is in stock or in your library.

See `LAUNCH.md` for the checklist and a script for testing with real fans.

## Brand

- Colours: background `#100F26`, panels `#1C1A3C`, text `#F6F4FF`. Yellow `#FFD60A` is only for the main button, pink `#FF5C9E` for stars and hearts, cyan `#2CD5F5` for progress. The rest of the colour comes from blurred covers.
- Fonts: Limelight for the logo and the one big title on each page, Karla for everything else. Both are under the SIL Open Font License (see `site/fonts`).
- `site/fonts.html` is a picker for trying other fonts.
- `site/brand.html` is the picker the brand was chosen from.
