// More comics (not on the five paths), the characters you can search for, and reading orders from videos.
globalThis.P1 = globalThis.P1 || {};
{
  // id: [title, edition, by, publisher, issues, what to search for, age, pitch, know first, length text]
  const MORE = {
    asm: ['The Amazing Spider-Man', 'Marvel Masterworks, Volume 1', 'Stan Lee and Steve Ditko', 'Marvel', 11, 'Amazing Spider-Man (1963)', 'All ages', 'The very first Spider-Man stories, from the spider bite on.', 'Nothing. It’s from the 1960s, so it’s wordier than new comics.'],
    ultimate: ['Ultimate Spider-Man: Power and Responsibility', 'Volume 1', 'Brian Michael Bendis and Mark Bagley', 'Marvel', 7, 'Ultimate Spider-Man (2000)', 'Teen', 'Peter Parker’s origin, retold from scratch for modern readers.', 'Nothing. It has its own separate world.'],
    blue: ['Spider-Man: Blue', 'Complete story', 'Jeph Loeb and Tim Sale', 'Marvel', 6, 'Spider-Man: Blue (2002)', 'Teen', 'Peter looks back on falling in love with Gwen Stacy.', 'That Peter has lost someone. The book tells you the rest.'],
    bnd: ['Spider-Man: Brand New Day', 'Omnibus, Volume 1', 'Dan Slott and others', 'Marvel', 1, 'Amazing Spider-Man (1999), from issue 546', 'Teen', 'Peter is single and broke again, with new villains and a fresh start.', 'It follows a big reset, which the book mentions but you can ignore.', 'One large collection'],
    spencer: ['Amazing Spider-Man: Back to Basics', 'Volume 1', 'Nick Spencer and Ryan Ottley', 'Marvel', 5, 'Amazing Spider-Man (2018)', 'Teen', 'Peter’s life falls apart and he moves in with one of his villains.', 'The films cover what you need.'],
    hickman: ['Ultimate Spider-Man: Married with Children', 'Volume 1', 'Jonathan Hickman and Marco Checchetto', 'Marvel', 6, 'Ultimate Spider-Man (2024)', 'Teen', 'Peter only gets his powers as a grown man with a wife and two kids.', 'Nothing. It’s a new world, separate from the 2000 series.'],
    gwen: ['Spider-Gwen: Most Wanted?', 'Volume 0', 'Jason Latour and Robbi Rodriguez', 'Marvel', 6, 'Spider-Gwen (2015)', 'Teen', 'In this world the spider bit Gwen Stacy, and the police want her for murder.', 'That the spider usually bites Peter Parker.'],
    redson: ['Superman: Red Son', 'Complete story', 'Mark Millar, Dave Johnson and Kilian Plunkett', 'DC', 3, 'Superman: Red Son (2003)', 'Teen', 'What if Superman’s rocket had landed in the Soviet Union?', 'The usual Superman story, so you can spot what changed.'],
    tomorrow: ['Superman: Whatever Happened to the Man of Tomorrow?', 'Complete story', 'Alan Moore and Curt Swan', 'DC', 2, 'Superman (1939) issue 423 and Action Comics (1938) issue 583', 'Teen', 'An imagined last Superman story, and a goodbye to the old comics.', 'It means more once you’ve read some Superman.'],
    kingdom: ['Kingdom Come', 'Complete story', 'Mark Waid and Alex Ross', 'DC', 4, 'Kingdom Come (1996)', 'Teen', 'An older Superman comes back to face a careless new generation of heroes.', 'Who the Justice League are.'],
    ddmiller: ['Daredevil by Frank Miller and Klaus Janson', 'Omnibus', 'Frank Miller and Klaus Janson', 'Marvel', 1, 'Daredevil (1964), from issue 158', 'Teen', 'The run that brought in Elektra and made the Kingpin Daredevil’s great enemy.', 'He’s a blind lawyer with sharp senses.', 'One large collection'],
    fear: ['Daredevil: The Man Without Fear', 'Complete story', 'Frank Miller and John Romita Jr.', 'Marvel', 5, 'Daredevil: The Man Without Fear (1993)', 'Older teen', 'Matt Murdock’s origin: his father, the accident and Elektra.', 'Nothing. It’s the beginning.'],
    yellow: ['Daredevil: Yellow', 'Complete story', 'Jeph Loeb and Tim Sale', 'Marvel', 6, 'Daredevil: Yellow (2001)', 'Teen', 'Matt remembers his first costume and his first love.', 'Nothing much. He’s writing to someone he has lost.'],
    guardian: ['Daredevil: Guardian Devil', 'Volume 1', 'Kevin Smith and Joe Quesada', 'Marvel', 8, 'Daredevil (1998)', 'Older teen', 'Matt is handed a baby who might be a savior or something much worse.', 'He’s Catholic and has bad luck with girlfriends.'],
    zdarsky: ['Daredevil: Know Fear', 'Volume 1', 'Chip Zdarsky and Marco Checchetto', 'Marvel', 5, 'Daredevil (2019)', 'Older teen', 'Daredevil comes back too soon, and someone dies.', 'He’s been badly hurt. The book opens there.'],
    endofdays: ['Daredevil: End of Days', 'Complete story', 'Brian Michael Bendis, David Mack and Klaus Janson', 'Marvel', 8, 'Daredevil: End of Days (2012)', 'Older teen, violent', 'Daredevil is dead, and a reporter tries to work out his last word.', 'It works best after a few other Daredevil books.'],
    ddbendis: ['Daredevil: Underboss', 'Volume 4', 'Brian Michael Bendis and Alex Maleev', 'Marvel', 6, 'Daredevil (1998), from issue 26', 'Older teen', 'Someone moves against the Kingpin, and Daredevil’s secret starts to leak.', 'Who the Kingpin is.'],
    astonishing: ['Astonishing X-Men', 'Omnibus', 'Joss Whedon and John Cassaday', 'Marvel', 25, 'Astonishing X-Men (2004)', 'Teen', 'A small team reopens the school just as someone claims to have a cure for mutants.', 'The X-Men films cover it.'],
    housex: ['House of X / Powers of X', 'Complete story', 'Jonathan Hickman, Pepe Larraz and R.B. Silva', 'Marvel', 12, 'House of X (2019)', 'Teen', 'Mutants stop asking for peace and build their own nation.', 'Who Xavier and Magneto are.'],
    wolverine: ['Wolverine', 'By Claremont and Miller', 'Chris Claremont and Frank Miller', 'Marvel', 4, 'Wolverine (1982)', 'Older teen', 'Logan goes to Japan for the woman he loves and has to face her father.', 'Nothing past the films.'],
    panther: ['Black Panther: A Nation Under Our Feet', 'Book 1', 'Ta-Nehisi Coates and Brian Stelfreeze', 'Marvel', 4, 'Black Panther (2016)', 'Teen', 'T’Challa comes home to a Wakanda that has stopped trusting its king.', 'The film covers most of it.'],
    winter: ['Captain America: Winter Soldier', 'Volume 1', 'Ed Brubaker and Steve Epting', 'Marvel', 7, 'Captain America (2004)', 'Teen', 'A spy thriller about a Soviet assassin that nobody can find.', 'Steve lost his partner Bucky in the war.'],
    moonknight: ['Moon Knight: From the Dead', 'Volume 1', 'Warren Ellis and Declan Shalvey', 'Marvel', 6, 'Moon Knight (2014)', 'Older teen, violent', 'Six strange cases in the city at night, each a complete story.', 'Nothing. Each issue stands alone.'],
    wonder: ['Wonder Woman: Blood', 'Volume 1', 'Brian Azzarello and Cliff Chiang', 'DC', 6, 'Wonder Woman (2011)', 'Older teen', 'Greek gods behave like a crime family, and Diana protects one of their victims.', 'Nothing. It’s a fresh start.'],
    hush: ['Batman: Hush', 'Complete story', 'Jeph Loeb and Jim Lee', 'DC', 12, 'Batman (1940) issues 608 to 619', 'Teen', 'Someone is sending all of Batman’s villains after him at once.', 'Who the main villains are.'],
    joke: ['Batman: The Killing Joke', 'Complete story', 'Alan Moore and Brian Bolland', 'DC', 1, 'Batman: The Killing Joke', 'Mature, violent', 'The Joker tries to prove anyone can break after one bad day.', 'Who the Joker and the Gordons are.'],
    extremis: ['Iron Man: Extremis', 'Complete story', 'Warren Ellis and Adi Granov', 'Marvel', 6, 'Iron Man (2004)', 'Older teen, violent', 'Tony Stark meets a weapon that makes his armor look old.', 'Nothing past the films.'],
    lantern: ['Green Lantern: Rebirth', 'Complete story', 'Geoff Johns and Ethan Van Sciver', 'DC', 6, 'Green Lantern: Rebirth (2004)', 'Teen', 'Hal Jordan returns from the dead and gets his ring back.', 'He was a hero who went bad. The book explains.'],
    bookofdoom: ['Fantastic Four: Books of Doom', 'Complete story', 'Ed Brubaker and Pablo Raimondi', 'Marvel', 6, 'Books of Doom (2005)', 'Teen', 'Doctor Doom’s life story, told his way, from orphan to king.', 'Nothing. It’s his origin.'],
    sw84: ['Marvel Super Heroes Secret Wars', 'Complete story', 'Jim Shooter, Mike Zeck and Bob Layton', 'Marvel', 12, 'Marvel Super Heroes Secret Wars (1984)', 'All ages', 'Heroes and villains are taken to a patchwork planet and told to fight.', 'Nothing. It introduces everyone.'],
    newav: ['New Avengers: Everything Dies', 'Volume 1', 'Jonathan Hickman and Steve Epting', 'Marvel', 6, 'New Avengers (2013)', 'Teen', 'Marvel’s cleverest people find out that whole universes are crashing together.', 'Who Black Panther and Mister Fantastic are.'],
    time: ['Avengers: Time Runs Out', 'Volume 1', 'Jonathan Hickman and others', 'Marvel', 5, 'Avengers (2012), from issue 35', 'Teen', 'The Avengers split over how to stop the end of everything.', 'Read Everything Dies first. This one drops you in the middle.'],
    secretwars: ['Secret Wars', 'Complete story', 'Jonathan Hickman and Esad Ribić', 'Marvel', 9, 'Secret Wars (2015)', 'Teen', 'The universe has ended, and Doctor Doom rules what is left as a god.', 'That the universes were crashing together. The two books before it show how.'],
    doom: ['Doctor Doom', 'Volume 1', 'Christopher Cantwell and Salvador Larroca', 'Marvel', 5, 'Doctor Doom (2019)', 'Teen', 'Doom is framed for a disaster and has to run from his own country.', 'He rules a small country and hates Reed Richards.'],
    avworld: ['Avengers: Avengers World', 'Volume 1', 'Jonathan Hickman and Jerome Opeña', 'Marvel', 6, 'Avengers (2012)', 'Teen', 'Captain America and Iron Man build a bigger team for much bigger threats.', 'Nothing past the films.'],
    ff: ['Fantastic Four by Jonathan Hickman', 'The Complete Collection, Volume 1', 'Jonathan Hickman and Dale Eaglesham', 'Marvel', 1, 'Fantastic Four (1998), from issue 570', 'Teen', 'Reed Richards tries to solve everything, and nearly forgets his family.', 'They’re a family of explorers with powers.', 'One large collection'],
    fullcircle: ['Fantastic Four: Full Circle', 'Graphic novel', 'Alex Ross', 'Marvel', 1, 'Fantastic Four: Full Circle', 'All ages', 'The four go into the Negative Zone in one short, very bright adventure.', 'Nothing. It’s short and complete.'],
    defenders: ['Defenders: There Are No Rules', 'Complete story', 'Al Ewing and Javier Rodríguez', 'Marvel', 5, 'Defenders (2021)', 'Teen', 'Doctor Strange picks a team by tarot card and chases a man back through time.', 'Nothing. Being a little lost is part of it.'],
    jessica: ['Jessica Jones: Alias', 'Volume 1', 'Brian Michael Bendis and Michael Gaydos', 'Marvel', 9, 'Alias (2001)', 'Mature, sex and strong language', 'A former superhero works as a private detective and drinks too much.', 'Nothing. It’s her first appearance.'],
    ironfist: ['The Immortal Iron Fist: The Last Iron Fist Story', 'Volume 1', 'Ed Brubaker, Matt Fraction and David Aja', 'Marvel', 6, 'Immortal Iron Fist (2006)', 'Teen', 'Danny Rand learns he isn’t the first Iron Fist, or the only one.', 'He’s a rich martial artist with a glowing fist.'],
    phoenix: ['X-Men: The Dark Phoenix Saga', 'Complete story', 'Chris Claremont and John Byrne', 'Marvel', 9, 'Uncanny X-Men (1963) issues 129 to 137', 'Teen', 'Jean Grey’s power grows until her friends have to stop her.', 'The X-Men films cover it. The comic is much better.'],
    dofp: ['X-Men: Days of Future Past', 'Complete story', 'Chris Claremont and John Byrne', 'Marvel', 7, 'Uncanny X-Men (1963) issues 138 to 143', 'Teen', 'A woman from a terrible future wakes up in her younger body to prevent it.', 'It follows The Dark Phoenix Saga.'],
    jl: ['Justice League: Origin', 'Volume 1', 'Geoff Johns and Jim Lee', 'DC', 6, 'Justice League (2011)', 'Teen', 'DC’s biggest heroes meet for the first time and argue the whole way through an invasion.', 'Nothing. It’s a fresh start.'],
    flash: ['The Flash: Move Forward', 'Volume 1', 'Francis Manapul and Brian Buccellato', 'DC', 8, 'The Flash (2011)', 'Teen', 'Barry Allen’s speed starts to change how he sees the world.', 'Nothing. It’s a fresh start.'],
    titans: ['The New Teen Titans: The Terror of Trigon', 'Complete story', 'Marv Wolfman and George Pérez', 'DC', 5, 'The New Teen Titans (1984)', 'Teen', 'Raven’s demon father comes for her, and her friends can’t stop him.', 'Who the Teen Titans are. The cartoon covers it.'],
    nightwing: ['Nightwing: Leaping into the Light', 'Volume 1', 'Tom Taylor and Bruno Redondo', 'DC', 6, 'Nightwing (2016), from issue 78', 'Teen', 'The first Robin inherits a fortune, and a puppy, and decides to fix his city.', 'He used to be Robin.'],
    radiant: ['Radiant Black: (Not So) Secret Origin', 'Volume 1', 'Kyle Higgins and Marcelo Costa', 'Image', 6, 'Radiant Black', 'Teen', 'A broke writer moves home to his parents and finds a tiny black hole.', 'Nothing. It’s its own world.'],
    spawn: ['Spawn', 'Origins Collection, Volume 1', 'Todd McFarlane', 'Image', 6, 'Spawn (1992)', 'Older teen, violent', 'A dead soldier makes a deal to see his wife again and comes back as something else.', 'Nothing. It’s the beginning.'],
    walking: ['The Walking Dead: Days Gone Bye', 'Volume 1', 'Robert Kirkman and Tony Moore', 'Image', 6, 'The Walking Dead (2003)', 'Mature, violent', 'A policeman wakes from a coma after the world has ended.', 'Nothing. The show starts the same way, then changes.'],
    hellboy: ['Hellboy: Seed of Destruction', 'Volume 1', 'Mike Mignola and John Byrne', 'Dark Horse', 4, 'Hellboy: Seed of Destruction', 'Teen', 'A demon who works for the good guys looks into the death of the man who raised him.', 'Nothing. It’s his first story.'],
  };
  for (const [id, [title, edition, by, pub, issues, find, age, fits, before, len]] of Object.entries(MORE)) {
    P1.books[id] = { title, edition, by, pub, issues, find, age, fits, before, ...(len && { len }) };
  }
}

// Who you can look up, other names people type for them, and the books they matter in.
P1.characters = {
  spiderman: { name: 'Spider-Man', also: 'Peter Parker, Spidey', books: ['ultimate', 'blue', 'asm', 'hickman', 'spencer', 'bnd'] },
  miles: { name: 'Miles Morales', also: 'Spider-Man', books: ['miles'] },
  gwen: { name: 'Spider-Gwen', also: 'Gwen Stacy, Ghost-Spider, Spider-Woman', books: ['gwen', 'blue'] },
  batman: { name: 'Batman', also: 'Bruce Wayne, Dark Knight', books: ['yearone', 'halloween', 'owls', 'hush', 'joke', 'kingdom', 'gcpd'] },
  superman: { name: 'Superman', also: 'Clark Kent, Kal-El', books: ['allstar', 'redson', 'kingdom', 'tomorrow'] },
  daredevil: { name: 'Daredevil', also: 'Matt Murdock', books: ['daredevil', 'fear', 'yellow', 'ddmiller', 'zdarsky', 'guardian', 'ddbendis', 'endofdays'] },
  wonderwoman: { name: 'Wonder Woman', also: 'Diana Prince', books: ['wonder', 'jl', 'kingdom', 'redson'] },
  xmen: { name: 'X-Men', also: 'Cyclops, Emma Frost, Professor X, mutants', books: ['astonishing', 'phoenix', 'dofp', 'housex'] },
  doom: { name: 'Doctor Doom', also: 'Victor von Doom, Doomsday', books: ['bookofdoom', 'secretwars', 'doom'] },
  fantastic: { name: 'Fantastic Four', also: 'Reed Richards, Mister Fantastic, Sue Storm, Invisible Woman, Johnny Storm, Human Torch, Ben Grimm, The Thing', books: ['fullcircle', 'ff', 'secretwars', 'bookofdoom'] },
  avengers: { name: 'Avengers', also: '', books: ['avworld', 'newav', 'time'] },
  strange: { name: 'Doctor Strange', also: 'Stephen Strange, Defenders', books: ['defenders'] },
  jean: { name: 'Jean Grey', also: 'Phoenix', books: ['phoenix'] },
  jessica: { name: 'Jessica Jones', also: 'Defenders', books: ['jessica'] },
  ironfist: { name: 'Iron Fist', also: 'Danny Rand, Defenders', books: ['ironfist'] },
  league: { name: 'Justice League', also: 'Aquaman, Cyborg', books: ['jl', 'kingdom'] },
  flash: { name: 'The Flash', also: 'Barry Allen', books: ['flash', 'jl'] },
  nightwing: { name: 'Nightwing', also: 'Dick Grayson, Robin', books: ['nightwing', 'titans'] },
  hellboy: { name: 'Hellboy', also: '', books: ['hellboy'] },
  spawn: { name: 'Spawn', also: 'Al Simmons', books: ['spawn'] },
  wolverine: { name: 'Wolverine', also: 'Logan', books: ['wolverine', 'astonishing', 'housex'] },
  joker: { name: 'The Joker', also: '', books: ['joke', 'halloween', 'hush'] },
  catwoman: { name: 'Catwoman', also: 'Selina Kyle', books: ['halloween', 'hush', 'yearone'] },
  gordon: { name: 'Jim Gordon', also: 'Commissioner Gordon', books: ['yearone', 'gcpd', 'halloween', 'joke'] },
  batwoman: { name: 'Batwoman', also: 'Kate Kane', books: ['batwoman'] },
  supergirl: { name: 'Supergirl', also: 'Kara Zor-El', books: ['supergirl'] },
  lantern: { name: 'Green Lantern', also: 'Hal Jordan', books: ['lantern', 'jl'] },
  miracle: { name: 'Mister Miracle', also: 'Scott Free, Big Barda', books: ['miracle'] },
  elektra: { name: 'Elektra', also: '', books: ['ddmiller', 'fear'] },
  kingpin: { name: 'Kingpin', also: 'Wilson Fisk', books: ['ddmiller', 'ddbendis'] },
  captain: { name: 'Captain America', also: 'Steve Rogers', books: ['winter'] },
  bucky: { name: 'Winter Soldier', also: 'Bucky Barnes', books: ['winter'] },
  ironman: { name: 'Iron Man', also: 'Tony Stark', books: ['extremis'] },
  thor: { name: 'Thor', also: 'Thor Odinson, Gorr', books: ['thor'] },
  hawkeye: { name: 'Hawkeye', also: 'Clint Barton', books: ['hawkeye'] },
  kate: { name: 'Kate Bishop', also: 'Hawkeye', books: ['hawkeye', 'youngavengers'] },
  widow: { name: 'Black Widow', also: 'Natasha Romanoff', books: ['widow'] },
  vision: { name: 'Vision', also: '', books: ['vision'] },
  panther: { name: 'Black Panther', also: 'T’Challa, Wakanda', books: ['panther'] },
  moonknight: { name: 'Moon Knight', also: 'Marc Spector', books: ['moonknight'] },
  msmarvel: { name: 'Ms. Marvel', also: 'Kamala Khan', books: ['msmarvel'] },
  surfer: { name: 'Silver Surfer', also: 'Norrin Radd', books: ['surfer'] },
  youngavengers: { name: 'Young Avengers', also: 'Wiccan, Hulkling, Patriot, Iron Lad', books: ['youngavengers'] },
  runaways: { name: 'Runaways', also: 'Nico Minoru', books: ['runaways'] },
  raven: { name: 'Raven', also: 'Teen Titans', books: ['raven', 'titans'] },
  invincible: { name: 'Invincible', also: 'Mark Grayson, Omni-Man', books: ['invincible'] },
  umbrella: { name: 'The Umbrella Academy', also: 'Hargreeves', books: ['umbrella'] },
  watchmen: { name: 'Watchmen', also: 'Rorschach, Doctor Manhattan', books: ['watchmen'] },
};

// Reading orders taken from videos, in the order each video covers them. Only the order is used: the notes are ours.
// b: a book we have. t: something the video names that we don't have. note: where our edition differs.
P1.guides = [
  // Our own picks. These have "about" in place of a video.
  { id: 'g-start', name: 'Great first comics', about: 'Books that people often read first, picked by us. Start anywhere.',
    items: ['yearone', 'ultimate', 'allstar', 'msmarvel', 'hawkeye', 'invincible', 'saga', 'halloween', 'miles', 'watchmen'].map(b => ({ b })) },
  { id: 'g-free', name: 'Free to read online', about: 'You can start every one of these today without paying, on the publishers’ own pages. Image gives away first issues. Marvel, DC, Star Wars and more post episodes on WEBTOON, and Viz opens the first chapters of its manga.', free: true,
    items: ['invincible', 'panther', 'squirrel', 'papergirls', 'zdarsky', 'saga', 'avworld', 'walking', 'descender', 'spawn', 'monstress', 'astonishing', 'ronin', 'children', 'truth'].map(b => ({ b })) },
  { id: 'g-doom', name: 'The road to Doomsday', about: 'The comics behind Avengers: Doomsday, which opened on December 18, 2026. Films change a lot, but these are where its ideas come from, so they may give parts away.',
    items: ['bookofdoom', 'sw84', 'newav', 'time', 'secretwars', 'doom'].map(b => ({ b })) },
  { id: 'g-drake', name: 'Get into Spider-Man', who: 'Comic Drake', video: 'Where to Start Reading Spider-Man!', url: 'https://www.youtube.com/watch?v=1l7KLvhzgl0',
    items: [{ b: 'ultimate', note: 'The video covers the whole series. This is where it starts.' }, { b: 'blue' }, { t: 'Amazing Spider-Man', note: 'The long-running main series.' }] },
  { id: 'g-report', name: 'Spider-Man, one era at a time', who: 'TheComicBookReport', video: 'Where to Start Reading Spider-Man', url: 'https://www.youtube.com/watch?v=dp43-PL6CyA',
    items: [{ b: 'asm', note: 'The video picks the bigger Omnibus, Volume 1.' }, { b: 'ultimate', note: 'The video picks the bigger Omnibus, Volume 1.' }, { b: 'bnd' }, { b: 'spencer', note: 'The video picks the bigger Omnibus, Volume 1.' }, { b: 'hickman' }] },
  { id: 'g-super', name: 'Get into Superman', who: 'Comics Guide101', video: 'How To Start Reading Superman', url: 'https://www.youtube.com/watch?v=IQgGdO3Nom8',
    items: [{ b: 'allstar' }, { b: 'redson' }, { b: 'tomorrow' }, { b: 'kingdom' }] },
  { id: 'g-dare', name: 'Get into Daredevil', who: 'Maddogg Comics', video: 'Where To Start: Daredevil', url: 'https://www.youtube.com/watch?v=k1WQuqY29_g',
    items: [{ b: 'ddmiller' }, { b: 'fear' }, { b: 'yellow' }, { b: 'guardian' }, { b: 'zdarsky', note: 'The video covers the whole run. This is where it starts.' }, { b: 'daredevil', note: 'The video covers the whole run. This is where it starts.' }, { b: 'endofdays' }, { b: 'ddbendis', note: 'The video covers the whole run. This is its first big story.' }] },
];

// Where to read a book free, legally, from its publisher. Each link was opened and its pages checked on December 31, 2026.
// adult: the page asks if you're over 18 first.
const image = (page, adult) => ({ what: 'Issue #1', first: 'issue #1', at: 'Image Comics', url: `https://imagecomics.com/read/${page}`, adult });
// url opens the first page of episode 1. rest is the list of every episode.
const webtoon = (page, no, ep = 'episode-1') => ({ what: 'Episodes', first: 'episode 1', at: 'WEBTOON', url: `https://www.webtoons.com/en/${page}/${ep}/viewer?title_no=${no}&episode_no=1`, rest: `https://www.webtoons.com/en/${page}/list?title_no=${no}` });
P1.free = {
  invincible: image('invincible', true), papergirls: image('paper-girls'), saga: image('saga', true), walking: image('the-walking-dead', true), descender: image('descender', true), spawn: image('spawn'), monstress: image('monstress', true),
  panther: webtoon('graphic-novel/black-panther-a-nation-under-our-feet', 9681), squirrel: webtoon('graphic-novel/the-unbeatable-squirrel-girl', 9293), zdarsky: webtoon('super-hero/daredevil', 10004), astonishing: webtoon('graphic-novel/astonishing-x-men', 9364), children: webtoon('graphic-novel/something-is-killing-the-children', 9354), ronin: webtoon('graphic-novel/teenage-mutant-ninja-turtles-the-last-ronin', 7681), truth: image('the-department-of-truth', true), avworld: webtoon('graphic-novel/avengers', 8478),
};
// Free series we don't have as books, in the groups the free list shows.
P1.freeKinds = { marvel: 'Marvel', dc: 'DC', starwars: 'Star Wars', screen: 'From shows, films and games', indie: 'More heroes and monsters' };
P1.freeMore = [
  { id: 'wayne', kind: 'dc', name: 'Batman: Wayne Family Adventures', line: 'Batman tries to be a dad to a houseful of sidekicks. Short, funny and easy to start.', ...webtoon('slice-of-life/batman-wayne-family-adventures', 3180, 'ep-1-moving-in') },
  { id: 'jeff', kind: 'marvel', name: 'Jeff the Land Shark', line: 'A baby shark with legs, straight from Marvel Rivals.', ...webtoon('super-hero/jeff-the-land-shark', 10560) },
  { id: 'milesmorales', kind: 'marvel', name: 'Miles Morales: Spider-Man', line: 'Miles’s later adventures, by Saladin Ahmed.', ...webtoon('super-hero/miles-morales-spider-man', 10008) },
  { id: 'loki', kind: 'marvel', name: 'Loki: Agent of Asgard', line: 'Loki runs secret missions for Asgard and tries to be better than his reputation.', ...webtoon('super-hero/loki-agent-of-asgard', 10753) },
  { id: 'ultx', kind: 'marvel', name: 'Ultimate X-Men', line: 'Peach Momoko’s X-Men: a teenage girl in Japan finds out she has powers.', ...webtoon('super-hero/ultimate-x-men', 10112) },
  { id: 'asm22', kind: 'marvel', name: 'The Amazing Spider-Man', line: 'Everyone in Peter’s life is angry with him, and he won’t say what he did.', ...webtoon('graphic-novel/the-amazing-spider-man-2022', 8475) },
  { id: 'ultimates', kind: 'marvel', name: 'The Ultimates', line: 'Tony Stark builds a team to take back a world that was stolen from them.', ...webtoon('graphic-novel/ultimates-2024', 10760) },
  { id: 'bigtime', kind: 'marvel', name: 'Spider-Man: Big Time', line: 'Peter gets a great job, a new girlfriend and a spot on the Avengers. It can’t last.', ...webtoon('action/spider-man-big-time', 10764) },
  { id: 'eternals', kind: 'marvel', name: 'Eternals: The 500 Year War', line: 'Short stories of the Eternals fighting the Deviants through history.', ...webtoon('super-hero/eternals-500-year-war', 3916) },
  { id: 'zatanna', kind: 'dc', name: 'Zatanna & the Ripper', line: 'A spell drops a young magician in London in 1888, where Jack the Ripper is on the loose.', ...webtoon('fantasy/zatanna-and-the-ripper', 4518, 'ep-1-worst-birthday-ever') },
  { id: 'outlaws', kind: 'dc', name: 'Red Hood: Outlaws', line: 'Red Hood, Artemis and Bizarro try to be proper heroes, and fail in style.', ...webtoon('action/red-hood-outlaws', 4603, 'ep-1-two-birds-one-clone') },
  { id: 'starwars', kind: 'starwars', name: 'Star Wars', line: 'Luke, Leia and Han, right after they blow up the Death Star.', ...webtoon('graphic-novel/star-wars-2015', 8476, 'chapter-1') },
  { id: 'vader', kind: 'starwars', name: 'Darth Vader: Black, White & Red', line: 'Short, sharp Vader stories in three colors.', ...webtoon('graphic-novel/star-wars-darth-vader-black-white-red', 9247) },
  { id: 'maul', kind: 'starwars', name: 'Darth Maul: Black, White & Red', line: 'Maul on the hunt, starting with a prison ship.', ...webtoon('graphic-novel/star-wars-darth-maul-black-white-and-red', 9576) },
  { id: 'avatar', kind: 'screen', name: 'Avatar: The Last Airbender', line: 'Aang and his friends, right after the show ends.', ...webtoon('graphic-novel/avatar-the-last-airbender', 6205) },
  { id: 'korra', kind: 'screen', name: 'The Legend of Korra', line: 'Korra and Asami, right after the show ends.', ...webtoon('action/the-legend-of-korra', 7823) },
  { id: 'stranger', kind: 'screen', name: 'Stranger Things', line: 'A girl who can see the future was in Dr. Brenner’s lab too.', ...webtoon('horror/stranger-things', 7822) },
  { id: 'witcher', kind: 'screen', name: 'The Witcher', line: 'Geralt meets a fisherman whose dead wife lives in a haunted mansion.', ...webtoon('supernatural/the-witcher', 7821) },
  { id: 'cyberpunk', kind: 'screen', name: 'Cyberpunk 2077', line: 'Life in Night City, starting with a Trauma Team crew.', ...webtoon('graphic-novel/cyberpunk-2077', 7820, 'ep-1-trauma-team-01') },
  { id: 'voxmachina', kind: 'screen', name: 'Critical Role: Vox Machina Origins', line: 'How the heroes of the show first met, and fought.', ...webtoon('graphic-novel/critical-role-vox-machina', 10108) },
  { id: 'predator', kind: 'screen', name: 'Predator', line: 'A Predator killed her family. Years later, she hunts them.', ...webtoon('action/predator', 8994) },
  { id: 'plants', kind: 'screen', name: 'Plants vs. Zombies', line: 'Crazy Dave and two kids hold off a zombie invasion. Good for younger readers.', ...webtoon('graphic-novel/plants-vs-zombies', 7819) },
  { id: 'oldguard', kind: 'screen', name: 'The Old Guard', line: 'The soldiers from the film who can’t die, and the people who want to know why.', ...image('the-old-guard', true) },
  { id: 'kickass', kind: 'screen', name: 'Kick-Ass', line: 'A comics fan with no powers puts on a costume anyway. Very violent.', ...image('kick-ass', true) },
  { id: 'deadlyclass', kind: 'screen', name: 'Deadly Class', line: 'In 1987, a homeless teenager is sent to a secret school for assassins.', ...image('deadly-class', true) },
  { id: 'outcast', kind: 'screen', name: 'Outcast', line: 'Demons have followed Kyle all his life, and he wants to know why.', ...image('outcast-by-kirkman-azaceta', true) },
  { id: 'gunslinger', kind: 'indie', name: 'Gunslinger Spawn', line: 'A Spawn from the Old West is stuck in the present day.', ...image('gunslinger-spawn') },
  { id: 'darkness', kind: 'indie', name: 'The Darkness', line: 'A mob hitman turns 21 and inherits an army of demons.', ...image('the-darkness', true) },
  { id: 'roguesun', kind: 'indie', name: 'Rogue Sun', line: 'A teenager inherits the powers of the superhero dad who left him.', ...image('rogue-sun') },
  { id: 'wolfman', kind: 'indie', name: 'The Astounding Wolf-Man', line: 'A man bitten by a werewolf decides to be a superhero. From the writer of Invincible.', ...image('the-astounding-wolf-man-2') },
  { id: 'firepower', kind: 'indie', name: 'Fire Power', line: 'A man learns to throw fireballs at a hidden temple. From the writer of Invincible.', ...image('fire-power-by-kirkman-samnee') },
  { id: 'powerfantasy', kind: 'indie', name: 'The Power Fantasy', line: 'Six people are each as strong as a country’s nuclear weapons, so they can never fight.', ...image('the-power-fantasy') },
  { id: 'powerbomb', kind: 'indie', name: 'Do a Powerbomb!', line: 'A wrestler enters a magic tournament to bring her mother back to life.', ...image('do-a-powerbomb') },
  { id: 'murderfalcon', kind: 'indie', name: 'Murder Falcon', line: 'A heavy metal guitarist and a falcon with a metal arm fight monsters.', ...image('murder-falcon') },
  { id: 'gideonfalls', kind: 'indie', name: 'Gideon Falls', line: 'A troubled young man and a lost priest keep seeing the same black barn.', ...image('gideon-falls', true) },
  { id: 'lumberjanes', kind: 'indie', name: 'Lumberjanes', line: 'Five best friends at summer camp keep running into monsters.', ...webtoon('graphic-novel/lumberjanes', 10010) },
];

// The free comics at the top of Home, in order, with one line each. An id is a book in P1.free, or a series in P1.freeMore.
P1.freeTop = [
  ['panther', 'T’Challa is king of Wakanda, and his own people are turning on him.'],
  ['milesmorales', 'Miles is balancing school, family and saving Brooklyn.'],
  ['starwars', 'Luke, Leia and Han, right after they blow up the Death Star.'],
  ['jeff', 'A baby shark with legs, straight from Marvel Rivals.'],
  ['wayne', 'Batman tries to be a dad to a houseful of sidekicks.'],
  ['spyfamily', 'A spy, an assassin and a girl who reads minds pretend to be a family.'],
  ['invincible', 'Mark finally gets powers like his dad, the strongest hero on Earth.'],
  ['onepiece', 'Luffy is made of rubber and wants to be king of the pirates.'],
  ['avatar', 'Aang and his friends, right after the show ends.'],
  ['squirrel', 'She talks to squirrels, starts college and beats villains nobody else can.'],
  ['papergirls', 'Four girls on a paper round in 1988 ride into a war between time travelers.'],
  ['zdarsky', 'One bad night as Daredevil, and now the police want him.'],
];

// What the home page features. Change this when the next big film or show arrives.
P1.now = { list: 'g-doom', label: 'In theaters now', title: 'Avengers: Doomsday' };

// Round pictures for characters: [cover, how far down to look].
P1.faces = {
  batman: ['absbat', 7], xmen: ['newx', 24], spiderman: ['ultimate', 17], superman: ['allstar', 24], daredevil: ['zdarsky', 12], wonderwoman: ['wonder', 20],
  wolverine: ['wolverine', 12], joker: ['joke', 5], miles: ['miles', 4], deadpool: ['deadpool', 24], hulk: ['hulk', 12], panther: ['panther', 18], harley: ['harleen', 9],
};

// Publishers on the Comics page, and the teams inside each one.
P1.publishers = {
  marvel: { name: 'Marvel', pub: 'Marvel', teams: {
    avengers: { name: 'Avengers', books: ['avworld', 'winter', 'extremis', 'thor', 'hawkeye', 'widow', 'vision', 'panther', 'newav', 'time', 'sw84'] },
    fantastic: { name: 'Fantastic Four', books: ['fullcircle', 'ff', 'bookofdoom', 'doom', 'secretwars'] },
    xmen: { name: 'X-Men', books: ['astonishing', 'phoenix', 'dofp', 'wolverine', 'housex'] },
    defenders: { name: 'Defenders', books: ['defenders', 'surfer', 'daredevil', 'jessica', 'ironfist'] },
    spider: { name: 'Spider-Man', books: ['ultimate', 'miles', 'blue', 'gwen', 'asm', 'hickman', 'spencer', 'bnd'] },
    street: { name: 'Street heroes', books: ['daredevil', 'moonknight', 'fear', 'yellow', 'ddmiller', 'guardian', 'ddbendis', 'zdarsky', 'endofdays', 'jessica', 'ironfist', 'hawkeye'] },
    young: { name: 'Young heroes', books: ['msmarvel', 'runaways', 'youngavengers', 'miles'] },
  } },
  dc: { name: 'DC', pub: 'DC', teams: {
    batman: { name: 'Batman', books: ['yearone', 'halloween', 'owls', 'hush', 'joke', 'batwoman', 'nightwing', 'gcpd'] },
    superman: { name: 'Superman', books: ['allstar', 'supergirl', 'redson', 'kingdom', 'tomorrow'] },
    league: { name: 'Justice League', books: ['jl', 'wonder', 'flash', 'lantern', 'kingdom'] },
    titans: { name: 'Teen Titans', books: ['raven', 'titans', 'nightwing'] },
    other: { name: 'Stand-alone', books: ['watchmen', 'miracle'] },
  } },
  image: { name: 'Image', pub: 'Image', teams: {
    heroes: { name: 'Superheroes', books: ['invincible', 'radiant', 'spawn'] },
    other: { name: 'Other worlds', books: ['saga', 'walking'] },
  } },
  darkhorse: { name: 'Dark Horse', pub: 'Dark Horse', teams: {} },
  boom: { name: 'BOOM!', pub: 'BOOM! Studios', teams: {} },
};
