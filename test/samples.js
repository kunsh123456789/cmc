// Made-up friends, reviews and comments. Used only by the tests: load this after data.js and before engine.js.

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
