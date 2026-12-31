// Real cover images: book id -> file in site/covers/. A book with no entry shows our own drawing.
// Covers belong to their publishers. tools/covers.json says where each one came from. One size serves everywhere, because an artifact can hold 512 files.
// wrap: pictures of the whole wraparound cover. We show the right half, which is the front.
globalThis.P1 = globalThis.P1 || {};
P1.photos = Object.fromEntries([
  'msmarvel', 'runaways', 'youngavengers', 'invincible', 'irredeemable', 'watchmen', 'yearone',
  'owls', 'halloween', 'batwoman', 'thor', 'supergirl', 'surfer', 'vision',
  'miracle', 'raven', 'blackhammer', 'umbrella', 'saga', 'allstar', 'daredevil',
  'hawkeye', 'miles', 'widow', 'gcpd',
  'asm', 'ultimate', 'blue', 'bnd', 'spencer', 'hickman', 'gwen', 'redson', 'tomorrow', 'kingdom',
  'ddmiller', 'fear', 'yellow', 'guardian', 'zdarsky', 'ddbendis', 'astonishing', 'housex', 'wolverine', 'panther',
  'bookofdoom', 'sw84', 'newav', 'time', 'secretwars', 'doom', 'avworld', 'ff', 'fullcircle', 'defenders', 'jessica',
  'ironfist', 'phoenix', 'dofp', 'jl', 'flash', 'titans', 'nightwing', 'radiant', 'spawn', 'walking', 'hellboy',
  'absbat', 'birthright', 'capmarvel', 'children', 'civil', 'darkknight', 'deadpool', 'descender', 'farsector', 'frontier', 'gauntlet', 'godloves', 'gotg', 'harleen', 'hulk', 'identity', 'locke', 'marvels', 'mirror', 'monstress', 'newx', 'oath', 'oldlogan', 'once', 'papergirls', 'planethulk', 'redhood', 'ronin', 'smashes', 'squirrel', 'truth', 'ultimates', 'whiteknight',
  'endofdays', 'jeff', 'magik', 'peni', 'cloak', 'luna', 'angela',
  'winter', 'moonknight', 'wonder', 'hush', 'joke', 'extremis', 'lantern',
].map(id => [id, `covers/${id}.jpg`]));
P1.wrap = [];
// Publishers' logos, by the same names as P1.publishers. Take a line out to show the name in words.
P1.logos = { marvel: 'logos/marvel.svg', dc: 'logos/dc.svg', image: 'logos/image.png', darkhorse: 'logos/darkhorse.svg', boom: 'logos/boom.webp', idw: 'logos/idw.svg' };
