// The catalogue: titles people already love, the comics, the paths, and the sample friends.
// Everything editorial lives here. No code changes are needed to add a book or a title.
globalThis.P1 = globalThis.P1 || {};

// Each path is five books. The order is the suggested reading order.
P1.paths = {
  young:  { name: 'Young heroes',      books: ['miles', 'msmarvel', 'runaways', 'raven', 'youngavengers'] },
  wrong:  { name: 'Heroes gone wrong', books: ['invincible', 'umbrella', 'blackhammer', 'irredeemable', 'watchmen'] },
  gotham: { name: 'Gotham after dark', books: ['yearone', 'owls', 'halloween', 'batwoman', 'gcpd'] },
  cosmic: { name: 'Gods and aliens',   books: ['allstar', 'thor', 'supergirl', 'surfer', 'saga'] },
  human:  { name: 'Powers and problems', books: ['hawkeye', 'daredevil', 'widow', 'vision', 'miracle'] },
};

// issues: how many issues the book holds (1 means a single, complete graphic novel).
// find: what to search for in an app. before: what you need to know first.
P1.books = {
  miles: { title: 'Miles Morales: Ultimate Spider-Man', edition: 'Ultimate Collection, Book 1', by: 'Brian Michael Bendis and Sara Pichelli', pub: 'Marvel', issues: 12, find: 'Ultimate Comics Spider-Man (2011)', age: 'Teen',
    fits: 'Miles gets bitten, hides it from his parents and has to decide if he wants any of this.', before: 'Only that this world already had a Spider-Man called Peter Parker.' },
  msmarvel: { title: 'Ms. Marvel: No Normal', edition: 'Volume 1', by: 'G. Willow Wilson and Adrian Alphona', pub: 'Marvel', issues: 5, find: 'Ms. Marvel (2014)', age: 'Teen',
    fits: 'A Jersey City fan of superheroes wakes up as one. Funny, warm and short.', before: 'Nothing. Kamala is as new to this as you are.' },
  runaways: { title: 'Runaways: Pride and Joy', edition: 'Volume 1', by: 'Brian K. Vaughan and Adrian Alphona', pub: 'Marvel', issues: 6, find: 'Runaways (2003)', age: 'Teen',
    fits: 'Six kids find out their parents are supervillains, and leave home that night.', before: 'Nothing. The whole cast is new.' },
  raven: { title: 'Teen Titans: Raven', edition: 'Graphic novel', by: 'Kami Garcia and Gabriel Picolo', pub: 'DC', issues: 1, find: 'Teen Titans: Raven', age: 'Teen',
    fits: 'Raven loses her memory and starts at a new school while something hunts her.', before: 'Nothing. It retells her story from the start.' },
  youngavengers: { title: 'Young Avengers: Sidekicks', edition: 'Volume 1', by: 'Allan Heinberg and Jim Cheung', pub: 'Marvel', issues: 6, find: 'Young Avengers (2005)', age: 'Teen',
    fits: 'Teenagers dressed like the Avengers turn up just after the real team falls apart.', before: 'The Avengers have broken up. The films cover the rest.' },

  invincible: { title: 'Invincible: Family Matters', edition: 'Volume 1', by: 'Robert Kirkman and Cory Walker', pub: 'Image', issues: 4, find: 'Invincible', age: 'Older teen, gets violent',
    fits: 'Mark’s powers arrive, his dad starts training him, and it all seems fine.', before: 'Nothing. This is where the whole story begins.' },
  umbrella: { title: 'The Umbrella Academy: Apocalypse Suite', edition: 'Volume 1', by: 'Gerard Way and Gabriel Bá', pub: 'Dark Horse', issues: 6, find: 'The Umbrella Academy: Apocalypse Suite', age: 'Older teen, violent',
    fits: 'A broken family of ex-child heroes meets again at their father’s funeral.', before: 'Nothing. It is a complete story.' },
  blackhammer: { title: 'Black Hammer: Secret Origins', edition: 'Volume 1', by: 'Jeff Lemire and Dean Ormston', pub: 'Dark Horse', issues: 6, find: 'Black Hammer', age: 'Older teen',
    fits: 'Heroes who saved the world are stuck on a farm and nobody can leave.', before: 'Nothing. The heroes only feel familiar.' },
  irredeemable: { title: 'Irredeemable', edition: 'Volume 1', by: 'Mark Waid and Peter Krause', pub: 'BOOM! Studios', issues: 4, find: 'Irredeemable', age: 'Mature, violent',
    fits: 'The world’s greatest hero snaps, and his old team tries to work out why.', before: 'Nothing. It is its own world.' },
  watchmen: { title: 'Watchmen', edition: 'Complete story', by: 'Alan Moore and Dave Gibbons', pub: 'DC', issues: 12, find: 'Watchmen (1986)', age: 'Mature, includes sexual violence',
    fits: 'Someone is killing retired heroes. Denser than the rest, so it comes last.', before: 'Nothing. By now you’ll know the rules it breaks.' },

  yearone: { title: 'Batman: Year One', edition: 'Complete story', by: 'Frank Miller and David Mazzucchelli', pub: 'DC', issues: 4, find: 'Batman (1940) issues 404 to 407', age: 'Older teen',
    fits: 'Bruce Wayne’s first year in the suit and Jim Gordon’s first year on the force.', before: 'Nothing. It is the beginning.' },
  owls: { title: 'Batman: The Court of Owls', edition: 'Volume 1', by: 'Scott Snyder and Greg Capullo', pub: 'DC', issues: 7, find: 'Batman (2011)', age: 'Teen',
    fits: 'A secret society has run Gotham for centuries, and Batman missed it.', before: 'Batman has had several Robins. That’s it.' },
  halloween: { title: 'Batman: The Long Halloween', edition: 'Complete story', by: 'Jeph Loeb and Tim Sale', pub: 'DC', issues: 13, find: 'Batman: The Long Halloween (1996)', age: 'Older teen',
    fits: 'One murder every holiday for a year, with most of Batman’s villains as suspects.', before: 'Nothing. Year One sets it up nicely.' },
  batwoman: { title: 'Batwoman: Elegy', edition: 'Complete story', by: 'Greg Rucka and J.H. Williams III', pub: 'DC', issues: 7, find: 'Detective Comics (1937) issues 854 to 860', age: 'Older teen',
    fits: 'Kate Kane hunts a cult leader who talks in Alice in Wonderland quotes.', before: 'Nothing. Her past is part of the story.' },
  gcpd: { title: 'Gotham Central: In the Line of Duty', edition: 'Book 1', by: 'Ed Brubaker, Greg Rucka and Michael Lark', pub: 'DC', issues: 10, find: 'Gotham Central (2003)', age: 'Older teen',
    fits: 'A police drama about the detectives who work in Batman’s city.', before: 'Who Batman is. He is barely in it.' },

  allstar: { title: 'All-Star Superman', edition: 'Complete story', by: 'Grant Morrison and Frank Quitely', pub: 'DC', issues: 12, find: 'All-Star Superman (2005)', age: 'Teen',
    fits: 'Superman learns he is dying and spends his time being kind on a huge scale.', before: 'Nothing. It covers his origin in one page.' },
  thor: { title: 'Thor: The God Butcher', edition: 'Thor: God of Thunder, Volume 1', by: 'Jason Aaron and Esad Ribić', pub: 'Marvel', issues: 5, find: 'Thor: God of Thunder (2012)', age: 'Teen',
    fits: 'Three Thors from three eras hunt a killer of gods.', before: 'Nothing past the films.' },
  supergirl: { title: 'Supergirl: Woman of Tomorrow', edition: 'Complete story', by: 'Tom King and Bilquis Evely', pub: 'DC', issues: 8, find: 'Supergirl: Woman of Tomorrow (2021)', age: 'Teen',
    fits: 'A girl hires Supergirl to help avenge her father, and they cross the galaxy.', before: 'Nothing. It stands alone.' },
  surfer: { title: 'Silver Surfer: New Dawn', edition: 'Volume 1', by: 'Dan Slott and Mike Allred', pub: 'Marvel', issues: 5, find: 'Silver Surfer (2014)', age: 'Teen',
    fits: 'A lonely cosmic hero gets a travel companion from a small seaside town.', before: 'He once worked for a planet-eater. The book reminds you.' },
  saga: { title: 'Saga', edition: 'Volume 1', by: 'Brian K. Vaughan and Fiona Staples', pub: 'Image', issues: 6, find: 'Saga', age: 'Mature, sex and violence',
    fits: 'Two soldiers from opposite sides of a war have a baby and run.', before: 'Nothing. No superheroes at all.' },

  hawkeye: { title: 'Hawkeye: My Life as a Weapon', edition: 'Volume 1', by: 'Matt Fraction and David Aja', pub: 'Marvel', issues: 5, find: 'Hawkeye (2012)', age: 'Teen',
    fits: 'What the Avenger with no powers does on his days off. Mostly gets hurt.', before: 'He is an Avenger who shoots arrows. Done.' },
  daredevil: { title: 'Daredevil by Mark Waid', edition: 'Volume 1', by: 'Mark Waid, Paolo Rivera and Marcos Martin', pub: 'Marvel', issues: 6, find: 'Daredevil (2011)', age: 'Teen',
    fits: 'A blind lawyer decides to be cheerful for once. The art shows you how he hears.', before: 'He is a blind lawyer with sharp senses. The book does the rest.' },
  widow: { title: 'Black Widow: The Finely Woven Thread', edition: 'Volume 1', by: 'Nathan Edmondson and Phil Noto', pub: 'Marvel', issues: 6, find: 'Black Widow (2014)', age: 'Teen',
    fits: 'Natasha takes spy jobs to pay for her past, one mission per issue.', before: 'Nothing past the films.' },
  vision: { title: 'The Vision', edition: 'The Complete Collection', by: 'Tom King and Gabriel Hernandez Walta', pub: 'Marvel', issues: 12, find: 'Vision (2015)', age: 'Older teen',
    fits: 'An android builds himself a family in the suburbs. It goes badly.', before: 'Nothing. The narrator fills you in.' },
  miracle: { title: 'Mister Miracle', edition: 'Complete story', by: 'Tom King and Mitch Gerads', pub: 'DC', issues: 12, find: 'Mister Miracle (2017)', age: 'Mature, deals with suicide',
    fits: 'An escape artist juggles a new baby and a war between gods.', before: 'Nothing. Being a little lost is part of it.' },
};

// recs: [book, strength 1 to 3, why this title leads to it]. The strongest comes first.
P1.titles = [
  { id: 'spiderverse', name: 'Spider-Verse', kind: 'Films', recs: [
    ['miles', 3, 'This is Miles’s origin story, drawn by the artist who co-created him. It is the same kid, before the multiverse.'],
    ['msmarvel', 2, 'Kamala has the same mix of family dinners, bad excuses and powers she can’t control yet.']] },
  { id: 'invincible', name: 'Invincible', kind: 'Show', recs: [
    ['invincible', 3, 'The show follows this comic closely. You’ll know the turns, and can see where the comic plays them differently.'],
    ['irredeemable', 2, 'It asks the question the show asks: what if the strongest person alive turned on us?']] },
  { id: 'batman22', name: 'The Batman', kind: 'Film', recs: [
    ['yearone', 3, 'The film’s young, angry, still-learning Batman starts here, with Jim Gordon beside him.'],
    ['halloween', 2, 'It is a serial-killer mystery wrapped around Gotham’s crime families, like the film.']] },
  { id: 'smgame', name: 'Marvel’s Spider-Man', kind: 'Games', recs: [
    ['miles', 3, 'If you liked playing as Miles, this is him on day one, learning to stick to walls.'],
    ['daredevil', 1, 'It has the same bright, bouncy New York rooftops, with a different local hero.']] },
  { id: 'guardians', name: 'Guardians of the Galaxy', kind: 'Films', recs: [
    ['saga', 3, 'It has the found family, the jokes and the strange planets, with higher stakes and no superheroes.'],
    ['surfer', 2, 'It is a cosmic road trip with a big heart and very odd aliens.']] },
  { id: 'theboys', name: 'The Boys', kind: 'Show', recs: [
    ['irredeemable', 3, 'If Homelander is why you watch, this is a whole book about that man losing control.'],
    ['watchmen', 2, 'This is the comic that first asked what superheroes would really do to the world.']] },
  { id: 'daredevil', name: 'Daredevil', kind: 'Show', recs: [
    ['daredevil', 3, 'It is the same lawyer and the same city, but lighter. The art finds clever ways to show what he hears.'],
    ['gcpd', 1, 'It has the show’s street-level crime and tired people doing their jobs.']] },
  { id: 'superman', name: 'Superman', kind: 'Film', recs: [
    ['allstar', 3, 'James Gunn named this book as an inspiration for the film. It has the same kind, hopeful Superman.'],
    ['supergirl', 2, 'It stars his cousin, who had a harder childhood and has less patience.']] },
  { id: 'umbrella', name: 'The Umbrella Academy', kind: 'Show', recs: [
    ['umbrella', 3, 'The first season is based on this book. The comic is faster and much stranger.'],
    ['blackhammer', 2, 'It is another family of odd heroes stuck in a house together.']] },
  { id: 'msmarvel', name: 'Ms. Marvel', kind: 'Show', recs: [
    ['msmarvel', 3, 'This is Kamala’s first story. Her powers are different here, and stretchier.'],
    ['runaways', 2, 'It has more teenagers with powers who can’t tell their parents.']] },
  { id: 'arkham', name: 'Batman: Arkham', kind: 'Games', recs: [
    ['owls', 3, 'Batman is trapped in a maze under Gotham by people who know him too well. It would make a great level.'],
    ['halloween', 2, 'It gives you nearly the full villain line-up in one mystery.']] },
  { id: 'wandavision', name: 'WandaVision', kind: 'Show', recs: [
    ['vision', 3, 'It has the same android and the same perfect suburb, with the same feeling that something is wrong.'],
    ['miracle', 1, 'It is another domestic story where you can’t quite trust what you see.']] },
  { id: 'thor', name: 'Thor: Love and Thunder', kind: 'Film', recs: [
    ['thor', 3, 'Gorr, the film’s villain, comes from this comic, where he is far more frightening.']] },
  { id: 'hawkeye', name: 'Hawkeye', kind: 'Show', recs: [
    ['hawkeye', 3, 'The show took its look, its tracksuit gang and its Clint-and-Kate bickering from this run.']] },
  { id: 'titans', name: 'Teen Titans', kind: 'Show', recs: [
    ['raven', 3, 'It is Raven’s story from the beginning, and the first in a series about the team.'],
    ['youngavengers', 1, 'It is another teen team that has to prove itself to the grown-ups.']] },
  { id: 'watchmen', name: 'Watchmen', kind: 'Show and film', recs: [
    ['watchmen', 3, 'Both screen versions come from these twelve issues. The show is a sequel to them.'],
    ['blackhammer', 2, 'It is about retired heroes with regrets, told with more warmth.']] },
  { id: 'widow', name: 'Black Widow', kind: 'Film', recs: [
    ['widow', 3, 'It is the same spy with the same guilt about her past, in painted art that looks like a film.']] },
  { id: 'supergirl', name: 'Supergirl', kind: 'Film', recs: [
    ['supergirl', 3, 'The film is based on this book. It is one complete story, told in eight issues.']] },
];

// Sample people so the social parts can be tried without accounts.
P1.friends = {
  maya:  { name: 'Maya',  start: 'miles',      color: '#E8352E' },
  theo:  { name: 'Theo',  start: 'miles',      color: '#2B4FC7' },
  priya: { name: 'Priya', start: 'yearone',    color: '#8A4FD0' },
  jonah: { name: 'Jonah', start: 'invincible', color: '#C2410C' },
  lena:  { name: 'Lena',  start: 'invincible', color: '#0B7A55' },
  sam:   { name: 'Sam',   start: 'hawkeye',    color: '#A3216B' },
};

// [friend, stars, one line]. Written for this prototype.
P1.reviews = {
  miles: [['maya', 5, 'I wasn’t ready for how much his dad would worry me.'], ['theo', 4, 'Slow start, then I read six issues in a row.']],
  msmarvel: [['maya', 5, 'The gas station scene is my whole personality now.']],
  runaways: [['theo', 4, 'I trusted the wrong kid. You will too.']],
  raven: [['lena', 4, 'Read it in one evening. The color choices are doing a lot.']],
  youngavengers: [['maya', 4, 'Figured out who Iron Lad was one page too late.']],
  invincible: [['jonah', 4, 'Knowing about the dad makes every nice scene worse.'], ['lena', 5, 'Gentler than the show, which made me nervous the whole time.']],
  umbrella: [['lena', 5, 'The Eiffel Tower opening. That’s the review.']],
  blackhammer: [['jonah', 5, 'Gail being stuck at nine years old broke me.']],
  irredeemable: [['jonah', 4, 'The first five pages are the scariest thing I read this year.']],
  watchmen: [['priya', 5, 'He’d already done it thirty-five minutes ago. I put the book down.']],
  yearone: [['priya', 5, 'Turns out it’s Gordon’s book.']],
  owls: [['priya', 4, 'I had to turn the book upside down in the maze.']],
  halloween: [['theo', 4, 'I still argue about who Holiday was.']],
  batwoman: [['lena', 5, 'The last thing Alice says made me start over.']],
  gcpd: [['priya', 5, 'Renee’s story deserved every award it got.']],
  allstar: [['sam', 5, 'One page with a girl on a ledge. I cried on a bus.']],
  thor: [['jonah', 5, 'Old king Thor alone in the hall. Wow.']],
  supergirl: [['maya', 5, 'The narrator’s last page got me.']],
  surfer: [['sam', 4, 'Dawn is the best thing to happen to that sad silver man.']],
  saga: [['theo', 5, 'Lying Cat should run for office.']],
  hawkeye: [['sam', 5, 'He bought the building. Of course he bought the building.']],
  daredevil: [['sam', 4, 'The sound effects are the best character.']],
  widow: [['priya', 4, 'She never lets herself keep anything, not even the cat.']],
  vision: [['lena', 5, 'I knew it from issue one and still wasn’t ready for the dog.']],
  miracle: [['theo', 5, 'The veggie tray scene, mid-war. Perfect.']],
};

// Sample comments: 'r:book:friend' is under that friend's review, 'l:list' is under a list.
P1.notes = {
  'r:miles:maya': [['theo', 'His dad is why I kept going.'], ['lena', 'Same. I texted mine right after.']],
  'r:miles:theo': [['maya', 'Told you to give it two issues.']],
  'r:msmarvel:maya': [['sam', 'You’ve quoted it at me four times.']],
  'r:invincible:jonah': [['lena', 'I kept waiting for it at every dinner.']],
  'r:yearone:priya': [['jonah', 'I came for Batman and left a Gordon fan.']],
  'r:watchmen:priya': [['jonah', 'I went back and read that page three times.']],
  'l:g-start': [['sam', 'Hawkeye is the one I hand to everybody.'], ['maya', 'Ms. Marvel for me, every time.']],
  'l:g-doom': [['theo', 'Read these before the movie and I was so ready.']],
};
