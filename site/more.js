// The second shelf: more comics, more characters, a page for each film, show and game, moods, and three more reading orders.
{
  // Same columns as MORE in library.js.
  const MORE = {
    darkknight: ['Batman: The Dark Knight Returns', 'Complete story', 'Frank Miller, Klaus Janson and Lynn Varley', 'DC', 4, 'Batman: The Dark Knight Returns (1986)', 'Mature, violent', 'A retired Batman in his fifties puts the suit back on, and the world isn’t ready.', 'The usual Batman story. This is the end of it.'],
    whiteknight: ['Batman: White Knight', 'Complete story', 'Sean Murphy', 'DC', 8, 'Batman: White Knight (2017)', 'Older teen', 'The Joker is cured, runs for office and sets out to prove Batman is the villain.', 'Who the Joker and Harley Quinn are.'],
    mirror: ['Batman: The Black Mirror', 'Complete story', 'Scott Snyder, Jock and Francesco Francavilla', 'DC', 11, 'Detective Comics (1937) issues 871 to 881', 'Older teen, violent', 'Jim Gordon’s son comes home, and nobody knows if he has really changed.', 'The Batman here is Dick Grayson, the first Robin.'],
    redhood: ['Batman: Under the Red Hood', 'Complete story', 'Judd Winick and Doug Mahnke', 'DC', 14, 'Batman (1940), from issue 635', 'Older teen, violent', 'A new crime boss in Gotham fights like someone Batman trained himself.', 'The Joker killed the second Robin, Jason Todd.'],
    harleen: ['Harleen', 'Complete story', 'Stjepan Šejić', 'DC', 3, 'Harleen (2019)', 'Mature', 'A young psychiatrist is sure she can help the Joker. You know how it ends.', 'Nothing. It’s Harley Quinn’s origin.'],
    absbat: ['Absolute Batman: The Zoo', 'Volume 1', 'Scott Snyder and Nick Dragotta', 'DC', 6, 'Absolute Batman (2024)', 'Older teen, violent', 'This Bruce Wayne has no money, no mansion and no butler. He is much bigger, though.', 'Nothing. It’s a new world.'],
    birthright: ['Superman: Birthright', 'Complete story', 'Mark Waid and Leinil Francis Yu', 'DC', 12, 'Superman: Birthright (2003)', 'Teen', 'Clark Kent travels the world and works out how to be Superman.', 'Nothing. It’s his origin.'],
    identity: ['Superman: Secret Identity', 'Complete story', 'Kurt Busiek and Stuart Immonen', 'DC', 4, 'Superman: Secret Identity (2004)', 'Teen', 'A boy who is teased for being named Clark Kent wakes up able to fly.', 'Nothing. It’s set in a world like ours.'],
    smashes: ['Superman Smashes the Klan', 'Complete story', 'Gene Luen Yang and Gurihiru', 'DC', 3, 'Superman Smashes the Klan (2019)', 'All ages, deals with racism', 'In 1946, a Chinese American family moves to Metropolis and the Klan turns up.', 'Nothing. It stands alone.'],
    frontier: ['DC: The New Frontier', 'Complete story', 'Darwyn Cooke', 'DC', 6, 'DC: The New Frontier (2004)', 'Teen', 'The Justice League comes together in the 1950s, as the space race begins.', 'Nothing. It introduces everyone.'],
    farsector: ['Far Sector', 'Complete story', 'N.K. Jemisin and Jamal Campbell', 'DC', 12, 'Far Sector (2019)', 'Older teen', 'A rookie Green Lantern solves a murder in a city where feelings are switched off.', 'Green Lanterns are space police with rings.'],

    newx: ['New X-Men: E Is for Extinction', 'Volume 1', 'Grant Morrison and Frank Quitely', 'Marvel', 4, 'New X-Men (2001), from issue 114', 'Teen', 'The X-Men drop the costumes, open the school and meet a villain who acts first.', 'The X-Men films cover it.'],
    godloves: ['X-Men: God Loves, Man Kills', 'Graphic novel', 'Chris Claremont and Brent Anderson', 'Marvel', 1, 'X-Men: God Loves, Man Kills', 'Teen, violent', 'A preacher turns the country against mutants. The second X-Men film started here.', 'Who Xavier and Magneto are.'],
    oldlogan: ['Wolverine: Old Man Logan', 'Complete story', 'Mark Millar and Steve McNiven', 'Marvel', 8, 'Wolverine (2003), from issue 66', 'Mature, very violent', 'The villains won, Logan is a farmer, and he needs the rent money.', 'Nothing past the films.'],
    deadpool: ['Deadpool: Dead Presidents', 'Volume 1', 'Brian Posehn, Gerry Duggan and Tony Moore', 'Marvel', 6, 'Deadpool (2012)', 'Older teen, violent', 'Zombie versions of dead US presidents attack, and only Deadpool can be blamed.', 'Nothing past the films.'],
    ultimates: ['The Ultimates: Super-Human', 'Volume 1', 'Mark Millar and Bryan Hitch', 'Marvel', 6, 'The Ultimates (2002)', 'Older teen', 'The government builds a superhero team. The first Avengers film borrowed a lot from it.', 'Nothing. It’s a separate world.'],
    civil: ['Civil War', 'Complete story', 'Mark Millar and Steve McNiven', 'Marvel', 7, 'Civil War (2006)', 'Teen', 'A new law splits the heroes behind Iron Man and Captain America.', 'Who the Avengers are.'],
    gauntlet: ['Infinity Gauntlet', 'Complete story', 'Jim Starlin, George Pérez and Ron Lim', 'Marvel', 6, 'Infinity Gauntlet (1991)', 'Teen', 'Thanos already has all six stones on page one. Then it gets worse.', 'The films cover it.'],
    marvels: ['Marvels', 'Complete story', 'Kurt Busiek and Alex Ross', 'Marvel', 4, 'Marvels (1994)', 'Teen', 'A news photographer watches Marvel’s heroes arrive from street level.', 'Nothing. It’s a tour of early Marvel.'],
    hulk: ['The Immortal Hulk: Or Is He Both?', 'Volume 1', 'Al Ewing and Joe Bennett', 'Marvel', 5, 'Immortal Hulk (2018)', 'Older teen, horror', 'Bruce Banner can die. The Hulk gets up again every night.', 'Bruce turns into the Hulk. That’s enough.'],
    planethulk: ['Planet Hulk', 'Complete story', 'Greg Pak and Carlo Pagulayan', 'Marvel', 14, 'Incredible Hulk (2000), from issue 92', 'Teen', 'The Hulk is shot into space and becomes a gladiator. Thor: Ragnarok used the idea.', 'Other heroes sent him away.'],
    squirrel: ['The Unbeatable Squirrel Girl: Squirrel Power', 'Volume 1', 'Ryan North and Erica Henderson', 'Marvel', 4, 'The Unbeatable Squirrel Girl (2015)', 'All ages', 'A computer science student with a squirrel’s powers talks villains out of it.', 'Nothing at all.'],
    capmarvel: ['Captain Marvel: Higher, Further, Faster, More', 'Volume 1', 'Kelly Sue DeConnick and David López', 'Marvel', 6, 'Captain Marvel (2014)', 'Teen', 'Carol Danvers takes a post in space and lands in a fight over a small planet.', 'Nothing past the film.'],
    oath: ['Doctor Strange: The Oath', 'Complete story', 'Brian K. Vaughan and Marcos Martin', 'Marvel', 5, 'Doctor Strange: The Oath (2006)', 'Teen', 'Someone shoots Doctor Strange over a cure that could save his friend.', 'Nothing past the film.'],
    // Heroes people meet in Marvel Rivals.
    jeff: ['It’s Jeff: Jeff-Verse', 'Collection', 'Kelly Thompson and Gurihiru', 'Marvel', 3, 'It’s Jeff (2023)', 'All ages', 'A baby land shark eats, naps and causes trouble all over the Marvel Universe.', 'Nothing at all.'],
    magik: ['Magik: Unleashed', 'Volume 1', 'Ashley Allen and Germán Peralta', 'Marvel', 5, 'Magik (2025)', 'Older teen', 'Something old wakes up under the Alaskan ice, and Magik goes demon hunting.', 'She’s a mutant and a sorceress who rules a hell called Limbo.'],
    peni: ['Edge of Spider-Verse', 'Complete story', 'David Hine, Jason Latour, Gerard Way and others', 'Marvel', 5, 'Edge of Spider-Verse (2014)', 'Teen', 'Five short stories about five different Spiders. Peni Parker and her robot get the last one.', 'Nothing. Each story starts fresh.'],
    cloak: ['Cloak and Dagger: Child of Darkness, Child of Light', 'Complete story', 'Bill Mantlo and Rick Leonardi', 'Marvel', 4, 'Cloak and Dagger (1983)', 'Teen', 'Two runaways share one power: she throws light, and he is a door into the dark.', 'Nothing. It explains where they came from.'],
    luna: ['War of the Realms: New Agents of Atlas', 'Complete story', 'Greg Pak and Gang Hyuk Lim', 'Marvel', 4, 'War of the Realms: New Agents of Atlas (2019)', 'Teen', 'Fire demons march on Asia, and Luna Snow joins the new team that stands in their way.', 'It’s part of a bigger war with Thor’s enemies. That’s all you need.'],
    angela: ['Angela, Asgard’s Assassin: Priceless', 'Volume 1', 'Kieron Gillen, Marguerite Bennett, Phil Jimenez and Stephanie Hans', 'Marvel', 6, 'Angela: Asgard’s Assassin (2014)', 'Teen', 'Thor’s lost sister has something that two kingdoms want back.', 'She was raised by angels to hate Asgard, then found out she was born there.'],
    gotg: ['Guardians of the Galaxy: Legacy', 'Volume 1', 'Dan Abnett, Andy Lanning and Paul Pelletier', 'Marvel', 6, 'Guardians of the Galaxy (2008)', 'Teen', 'The run that put this team together, talking raccoon and all.', 'It follows a big space war. The book catches you up.'],

    papergirls: ['Paper Girls', 'Volume 1', 'Brian K. Vaughan and Cliff Chiang', 'Image', 5, 'Paper Girls', 'Older teen', 'Four girls on a paper round in 1988 ride into a war between time travelers.', 'Nothing. It starts here.'],
    descender: ['Descender: Tin Stars', 'Volume 1', 'Jeff Lemire and Dustin Nguyen', 'Image', 6, 'Descender', 'Teen', 'A robot boy wakes up in a galaxy that has outlawed robots.', 'Nothing. It starts here.'],
    monstress: ['Monstress: Awakening', 'Volume 1', 'Marjorie Liu and Sana Takeda', 'Image', 6, 'Monstress', 'Mature, violent', 'A girl shares her body with an old and hungry monster.', 'Nothing, but go slowly. It’s a big world.'],
    truth: ['The Department of Truth: The End of the World', 'Volume 1', 'James Tynion IV and Martin Simmonds', 'Image', 5, 'The Department of Truth', 'Mature', 'If enough people believe a conspiracy theory, it becomes real.', 'Nothing. It starts here.'],

    children: ['Something Is Killing the Children', 'Volume 1', 'James Tynion IV and Werther Dell’Edera', 'BOOM! Studios', 5, 'Something Is Killing the Children', 'Mature, violent', 'Children are vanishing, and a stranger comes to town who can see why.', 'Nothing. It starts here.'],
    once: ['Once & Future: The King Is Undead', 'Volume 1', 'Kieron Gillen and Dan Mora', 'BOOM! Studios', 6, 'Once & Future', 'Older teen, violent', 'King Arthur is back and he’s awful. A monster-hunting grandmother steps in.', 'Nothing. It starts here.'],
    locke: ['Locke & Key: Welcome to Lovecraft', 'Volume 1', 'Joe Hill and Gabriel Rodríguez', 'IDW', 6, 'Locke & Key: Welcome to Lovecraft', 'Mature, violent', 'Three children move into a house where the keys do impossible things.', 'Nothing. It’s darker than the show.'],
    ronin: ['Teenage Mutant Ninja Turtles: The Last Ronin', 'Complete story', 'Kevin Eastman, Peter Laird and Tom Waltz', 'IDW', 5, 'TMNT: The Last Ronin (2020)', 'Older teen, violent', 'Only one Turtle is left, and he has one job to finish.', 'Who the four Turtles are.'],
  };
  for (const [id, [title, edition, by, pub, issues, find, age, fits, before]] of Object.entries(MORE)) P1.books[id] = { title, edition, by, pub, issues, find, age, fits, before };

  const put = (o, more) => { for (const [k, ids] of Object.entries(more)) o[k].books.push(...ids); };
  put(P1.characters, {
    batman: ['whiteknight', 'mirror', 'redhood', 'darkknight', 'absbat'], superman: ['birthright', 'identity', 'smashes'], wonderwoman: ['frontier'],
    xmen: ['newx', 'godloves'], avengers: ['ultimates', 'civil', 'marvels', 'gauntlet'], strange: ['oath'], jean: ['newx'], league: ['frontier'], nightwing: ['mirror'],
    wolverine: ['oldlogan', 'newx'], joker: ['whiteknight', 'harleen', 'redhood', 'darkknight'], gordon: ['mirror'], lantern: ['farsector', 'frontier'], captain: ['civil', 'ultimates'], ironman: ['civil', 'ultimates'],
  });
  Object.assign(P1.characters, {
    harley: { name: 'Harley Quinn', also: 'Harleen Quinzel', books: ['harleen', 'whiteknight'] },
    redhood: { name: 'Red Hood', also: 'Jason Todd, Robin', books: ['redhood'] },
    deadpool: { name: 'Deadpool', also: 'Wade Wilson', books: ['deadpool'] },
    magneto: { name: 'Magneto', also: 'Erik Lehnsherr', books: ['godloves', 'housex'] },
    hulk: { name: 'Hulk', also: 'Bruce Banner', books: ['hulk', 'planethulk'] },
    thanos: { name: 'Thanos', also: '', books: ['gauntlet'] },
    capmarvel: { name: 'Captain Marvel', also: 'Carol Danvers', books: ['capmarvel'] },
    squirrel: { name: 'Squirrel Girl', also: 'Doreen Green', books: ['squirrel'] },
    gotg: { name: 'Guardians of the Galaxy', also: 'Star-Lord, Gamora, Rocket Raccoon, Groot, Drax', books: ['gotg'] },
    jeff: { name: 'Jeff the Land Shark', also: 'Marvel Rivals', books: ['jeff'] },
    magik: { name: 'Magik', also: 'Illyana Rasputina, X-Men, Marvel Rivals', books: ['magik'] },
    peni: { name: 'Peni Parker', also: 'SP//dr, Marvel Rivals', books: ['peni'] },
    cloak: { name: 'Cloak and Dagger', also: 'Tyrone Johnson, Tandy Bowen, Marvel Rivals', books: ['cloak'] },
    luna: { name: 'Luna Snow', also: 'Seol Hee, Marvel Rivals', books: ['luna'] },
    angela: { name: 'Angela', also: 'Aldrif, Thor’s sister, Marvel Rivals', books: ['angela'] },
    mantis: { name: 'Mantis', also: 'Guardians of the Galaxy, Marvel Rivals', books: ['gotg'] },
    warlock: { name: 'Adam Warlock', also: 'Marvel Rivals', books: ['gauntlet'] },
    turtles: { name: 'Ninja Turtles', also: 'TMNT, Leonardo, Raphael, Donatello, Michelangelo', books: ['ronin'] },
  });
  put(P1.publishers.marvel.teams, { avengers: ['ultimates', 'civil', 'gauntlet', 'marvels', 'capmarvel', 'hulk', 'planethulk', 'gotg', 'angela', 'luna'], xmen: ['newx', 'godloves', 'oldlogan', 'deadpool', 'magik'], defenders: ['oath'], spider: ['peni'], street: ['cloak'], young: ['squirrel', 'jeff', 'cloak'] });
  put(P1.publishers.dc.teams, { batman: ['whiteknight', 'mirror', 'redhood', 'darkknight', 'harleen', 'absbat'], superman: ['birthright', 'identity', 'smashes'], league: ['frontier', 'farsector'] });
  put(P1.publishers.image.teams, { other: ['papergirls', 'descender', 'monstress', 'truth'] });
  P1.publishers.idw = { name: 'IDW', pub: 'IDW', teams: {} };

  const own = (id, name, about, books) => ({ id, name, about, items: books.map(b => ({ b })) });
  const rivals = [['jeff', 'For Jeff the Land Shark players. WEBTOON has another series of his, free.', 'jeff'], ['luna', 'For Luna Snow players'], ['magik', 'For Magik players'], ['peni', 'For Peni Parker players'], ['cloak', 'For Cloak and Dagger players'], ['squirrel', 'For Squirrel Girl players', 'squirrel'], ['angela', 'For Angela players'], ['gotg', 'For Mantis players. She’s on this team.'], ['gauntlet', 'For Adam Warlock players. He runs the plan against Thanos.'], ['ironfist', 'For Iron Fist players. The game’s hero is Lin Lie, but this is the book that opened up the Iron Fist story.'], ['moonknight', 'For Moon Knight players']];
  P1.guides.splice(2, 0,
    { id: 'g-rivals', name: 'Straight from Marvel Rivals', about: 'You know them from the game. Here’s a first comic for the heroes who don’t get the spotlight. Start with whoever you play.', items: rivals.map(([b, note, free]) => ({ b, note, free })) },
    own('g-bat', 'Get into Batman', 'Our order, from his first year to his last case. Stop whenever you like.', ['yearone', 'halloween', 'hush', 'redhood', 'mirror', 'owls', 'whiteknight', 'darkknight']),
    own('g-x', 'Get into the X-Men', 'Our order. It opens with two modern books, then goes back for the classics.', ['astonishing', 'newx', 'phoenix', 'dofp', 'godloves', 'housex']),
    own('g-av', 'Get into the Avengers', 'Our order. Every book here fed one of the films.', ['ultimates', 'winter', 'extremis', 'civil', 'gauntlet', 'planethulk']));

  // Films, shows and games that aren't in the "what have you loved?" picker. Same shape as P1.titles.
  P1.screens = [
    { id: 'rivals', name: 'Marvel Rivals', kind: 'Game', recs: [['jeff', 3, 'The game made him a star. This book collects his own comics, and most of them have no words.'], ['magik', 2, 'It is Magik on her own, sword and all, in a new series from 2025.'], ['luna', 1, 'It is where Luna Snow first joined the comics.']] },
    { id: 'doomsday', name: 'Avengers: Doomsday', kind: 'Film', recs: [['bookofdoom', 3, 'It tells you who Doctor Doom is, in his own words.'], ['secretwars', 2, 'Doom wins and rules what’s left. It is the biggest Doom story there is.']] },
    { id: 'fantastic', name: 'The Fantastic Four: First Steps', kind: 'Film', recs: [['fullcircle', 3, 'It has the same bright, retro look, in one short adventure.'], ['ff', 2, 'The long version: a family of explorers who can’t stop fixing things.']] },
    { id: 'infinity', name: 'Avengers: Infinity War and Endgame', kind: 'Films', recs: [['gauntlet', 3, 'It is the comic behind both films. The snap happens early here.'], ['civil', 1, 'It is how the comics broke the Avengers apart.']] },
    { id: 'civilwar', name: 'Captain America: Civil War', kind: 'Film', recs: [['civil', 3, 'It is the same split, with many more heroes on each side.'], ['winter', 2, 'Bucky’s return, as the comics told it.']] },
    { id: 'panther', name: 'Black Panther', kind: 'Films', recs: [['panther', 3, 'T’Challa has the crown, and now Wakanda has questions.']] },
    { id: 'xmen97', name: 'X-Men ’97 and the X-Men films', kind: 'Show and films', recs: [['astonishing', 3, 'It has the classic team, quick jokes and a proper villain, and it needs no homework.'], ['phoenix', 2, 'It is the Jean Grey story that every version comes back to.'], ['godloves', 1, 'The second film is built on this one.']] },
    { id: 'logan', name: 'Logan', kind: 'Film', recs: [['oldlogan', 3, 'The film took its tired, older Wolverine from here. The plot is very different.'], ['wolverine', 2, 'It is Logan on his own, and sadder than you’d expect.']] },
    { id: 'deadpool', name: 'Deadpool', kind: 'Films', recs: [['deadpool', 3, 'It has the same bad jokes and the same mess.']] },
    { id: 'joker', name: 'Joker', kind: 'Films', recs: [['joke', 3, 'It is the best-known version of how one bad day made him.'], ['harleen', 2, 'It follows Harley as she falls for him, step by step.'], ['whiteknight', 2, 'What if the Joker got better?']] },
    { id: 'redhoodfilm', name: 'Batman: Under the Red Hood', kind: 'Film', recs: [['redhood', 3, 'It is the comic the animated film came from.']] },
    { id: 'moonknight', name: 'Moon Knight', kind: 'Show', recs: [['moonknight', 3, 'It is six short, strange cases, and the art is the reason to come.']] },
    { id: 'jessica', name: 'Jessica Jones', kind: 'Show', recs: [['jessica', 3, 'It is where she comes from: same job, same temper.']] },
    { id: 'strange', name: 'Doctor Strange', kind: 'Films', recs: [['oath', 3, 'It is a quick mystery with the film’s sense of humor.'], ['defenders', 1, 'It is Strange at his strangest.']] },
    { id: 'capmarvel', name: 'Captain Marvel', kind: 'Film', recs: [['capmarvel', 3, 'It has the same pilot, the same stubbornness, and a cat.']] },
    { id: 'wonderwoman', name: 'Wonder Woman', kind: 'Films', recs: [['wonder', 3, 'It keeps the Greek gods and makes them frightening.']] },
    { id: 'league', name: 'Justice League', kind: 'Films', recs: [['jl', 3, 'It is the team’s first meeting, against the same villain’s boss.'], ['frontier', 2, 'The same heroes in the 1950s, and gorgeous.']] },
    { id: 'walking', name: 'The Walking Dead', kind: 'Show', recs: [['walking', 3, 'It opens the way the show does, then goes its own way.']] },
    { id: 'hellboy', name: 'Hellboy', kind: 'Films', recs: [['hellboy', 3, 'The 2004 film is based on this story.']] },
    { id: 'locke', name: 'Locke & Key', kind: 'Show', recs: [['locke', 3, 'It has the same house and the same keys, but it is much scarier.']] },
    { id: 'papergirls', name: 'Paper Girls', kind: 'Show', recs: [['papergirls', 3, 'The show stopped after one season. The comic tells the whole story.']] },
    { id: 'strangerthings', name: 'Stranger Things', kind: 'Show', recs: [['papergirls', 3, 'It has kids on bikes in the 1980s and something very wrong with the sky.'], ['children', 2, 'It has a small town with monsters, played for real fear.']] },
    { id: 'turtles', name: 'Teenage Mutant Ninja Turtles', kind: 'Films and shows', recs: [['ronin', 3, 'It is the grown-up one, set long after the cartoons.']] },
  ];

  P1.moods = {
    light: { name: 'Funny and light', books: ['jeff', 'msmarvel', 'hawkeye', 'surfer', 'squirrel', 'deadpool', 'daredevil', 'spencer', 'ultimate', 'fullcircle', 'nightwing', 'asm', 'bnd', 'once', 'astonishing', 'capmarvel', 'youngavengers'] },
    dark: { name: 'Dark and tense', books: ['magik', 'cloak', 'yearone', 'halloween', 'owls', 'joke', 'mirror', 'redhood', 'watchmen', 'irredeemable', 'spawn', 'walking', 'hulk', 'children', 'locke', 'moonknight', 'ddmiller', 'ddbendis', 'zdarsky', 'guardian', 'fear', 'endofdays', 'oldlogan', 'harleen', 'darkknight', 'jessica', 'wonder', 'extremis', 'monstress', 'truth', 'absbat', 'godloves', 'bookofdoom'] },
    big: { name: 'Huge and epic', books: ['luna', 'angela', 'thor', 'secretwars', 'sw84', 'newav', 'time', 'avworld', 'housex', 'kingdom', 'gauntlet', 'civil', 'jl', 'planethulk', 'phoenix', 'lantern', 'ultimates', 'saga', 'ff', 'titans', 'gotg', 'invincible', 'monstress', 'frontier', 'doom', 'dofp', 'newx', 'panther'] },
    warm: { name: 'Heartfelt', books: ['allstar', 'blue', 'yellow', 'supergirl', 'identity', 'smashes', 'miles', 'hickman', 'raven', 'marvels', 'miracle', 'vision', 'blackhammer', 'descender', 'saga', 'birthright', 'tomorrow', 'ronin', 'runaways'] },
    puzzle: { name: 'Mystery and crime', books: ['peni', 'halloween', 'gcpd', 'hush', 'jessica', 'batwoman', 'winter', 'farsector', 'moonknight', 'oath', 'widow', 'mirror', 'endofdays', 'watchmen', 'truth', 'whiteknight', 'ironfist', 'wolverine', 'ddbendis'] },
    odd: { name: 'Strange', books: ['umbrella', 'defenders', 'miracle', 'papergirls', 'redson', 'gwen', 'blackhammer', 'vision', 'hellboy', 'radiant', 'flash', 'truth', 'surfer', 'once'] },
  };
}
