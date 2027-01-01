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
- `site/wall.js`: the comic wall, opened from Browse. It shows every cover edge to edge and never ends. Scrolling, pinching or + and - zoom. The covers come from a few big sheets made by `python3 tools/make-wall.py`, which also writes `site/sheets.js`. The moving strip on Home uses its own sheet; the comics in it are listed in that script. Run it after adding a book; a test fails if you forget.
- Contact us (`#contact`) and Add your comic (`#addcomic`): what people send is kept in the artifact's database under `mail/<their id>`. Only they and the owner can read it. The owner reads it under Settings, Inbox.
- `site/shelf.js`: the big shelf, 250 popular comics with one line of text each. Its first line names the columns. It also adds their characters, teams, screen pages and lists. To add a comic, add a line here and a cover source in `tools/covers.json`.
- `site/fan.js`: the fan's voice. An editor's note for each comic (`P1.eds`), the real issue numbers each book holds (`P1.starts`, `P1.holds`), a line about each writer and artist with five or more books, and some others (`P1.makers`), and shop talk (`P1.terms`). A new book needs a note, and a start number if it doesn't begin at #1.
- `site/social.js`: saves to the reader's Claude account and shares with other readers, when the app is opened as a Claude artifact. Anywhere else it does nothing and data stays in the browser.
- `site/engine.js`: the rules (search, lists, reading pasted video descriptions, recommending, path order, finishing, review locks, year totals). No page code, covered by `test/`.
- `P1.freeTop` in `site/library.js`: the free comics at the top of Home, in order. One tap opens page one on the publisher's reader. Image and WEBTOON don't allow their readers to be shown inside another page, so the comic opens on their site.
- `P1.free` and `P1.freeMore` in `site/library.js`: comics that are free to read on their publisher's own page. `P1.freeMore` is grouped by `P1.freeKinds`. More first issues are at https://imagecomics.com/comics/read-first-issues. Every link was opened on December 31, 2026. Check them again now and then, because publishers take free reads down.
- `site/covers.js`: which books have a real cover. The images aren't in this repository. `tools/covers.json` says where each one comes from. Run `npm run covers` (needs Python with Pillow) to download them into `site/covers/`, up to 800 pixels wide. There is one size only, because an artifact can hold 512 files. The same command gets the publishers' logos (`site/logos/`, listed in `P1.logos`). They all belong to their publishers. Get permission or a licensed source before a public launch.
- `site/art.js`: an original drawing and palette for each book, shown when a book has no cover image.
- `site/app.js`, `site/app.css`: the interface.

## What is not real yet

- Real friends work only inside the Claude artifact, for people who can edit it: the owner's organization, or people invited by email as editors. Anyone else sees an invitation instead of friends. A public launch needs its own accounts and server.
- The review lock is only a page rule: a friend's reviews reach the browser before the page hides them. A server must enforce it.
- News about friends shows in the app only. There are no emails or phone notifications.
- Lists from videos are made by pasting the video's chapters or description. Pulling them in automatically needs a server and a YouTube Data API key.
- "Popular starter comics" is our own selection, not real reading data.
- Issue numbers, age notes, moods and the editor's notes were written from memory, with only a few spot checks. For `site/shelf.js`, most issue numbers were checked against Apple Books, Penguin Random House or Image Comics pages, but the descriptions and notes were not. Have someone who knows comics read `site/fan.js` and `site/shelf.js` before launch.
- The privacy and house rules page is a plain draft, not legal advice.
- "Get the book" links open a search or a home page. They don't check whether a book is in stock or in your library.

See `LAUNCH.md` for the checklist and a script for testing with real fans.

## Brand

- Colours: background `#100F26`, panels `#1C1A3C`, text `#F6F4FF`. Yellow `#FFD60A` is only for the main button, pink `#FF5C9E` for stars and hearts, cyan `#2CD5F5` for progress. The rest of the colour comes from blurred covers.
- Fonts: Limelight for the logo and the one big title on each page, Karla for everything else. Both are under the SIL Open Font License (see `site/fonts`).
- Editor's notes are lettered in capitals in a yellow-to-white caption box, starting "Editor's note:", as in printed comics. They use Balsamiq Sans (SIL Open Font License).
- Comic mode (a switch in Settings, `s.comic`) turns pages into comic pages: black gutters, inked panels, captions, speech balloons and fine print. It is all in the last part of `app.css`, under `.comic`. Covers keep square corners, like real comics.
- `site/fonts.html` is a picker for trying other fonts.
- `site/brand.html` is the picker the brand was chosen from.

## Lists and profiles

- "Begin this list" starts a reading list and shows its progress (`s.begun`, `P.progressOf`). Books already read count. You can have several lists on the go.
- Profiles show a row of numbers: comics, this year, lists, following and followers. All are counted from what people really did. Followers are the people whose shared page says they follow you, so someone you hide stops counting.
- Six covers have no larger version that we could find: Radiant Black, The New Teen Titans, Black Widow, New X-Men, God Loves, Man Kills, and Daredevil: End of Days.
