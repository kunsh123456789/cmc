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

- `site/data.js`: the catalogue. Titles people love, 25 comics on 5 paths, the reason each title leads to a book, sample friends and reviews.
- `site/library.js`: more comics, characters, publishers and teams, reading orders taken from videos (each one credited), the covers on the home page, and `P1.now`, which sets what the home page features. Update `P1.now` when the next big film arrives.
- `site/engine.js`: the rules (search, lists, reading pasted video descriptions, recommending, path order, finishing, review locks, year totals). No page code, covered by `test/`.
- `site/covers.js`: which books have a real cover. The images aren't in this repository. Run `npm run covers` to download them to `site/covers/`. They belong to their publishers. Get permission or a licensed source before a public launch.
- `site/splash.js`: the drawing used at the top of the home page when no covers are downloaded.
- `site/art.js`: an original drawing and palette for each book, shown when a book has no cover image.
- `site/app.js`, `site/app.css`: the interface.

## What is not real yet

- Friends, their reviews and their read-along progress are samples. Real ones need accounts and a server.
- The review lock is only a page rule here, since all the data ships with the page. A server must enforce it.
- Lists from videos are made by pasting the video's chapters or description. Pulling them in automatically needs a server and a YouTube Data API key.
- "Popular starter comics" is our own selection, not real reading data.
- Your data stays in one browser (`localStorage`).
- "Get the book" links open a search or a home page. They don't check whether a book is in stock or in your library.

## Brand

- Colours: background `#14132E`, panels `#24224B`, text `#F6F4FF`, buttons `#FFD60A`, stars `#FF5C9E`, highlights `#2CD5F5`.
- Fonts: Young Serif for headings, Instrument Sans for everything else. Both are under the SIL Open Font License (see `site/fonts`).
- `site/fonts.html` is a picker for trying other fonts.
- `site/brand.html` is the picker the brand was chosen from.
