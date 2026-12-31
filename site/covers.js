// Real cover images: book id -> file in site/covers/. A book with no entry shows our own drawing.
// Covers belong to their publishers. Found through Open Library, except miles, widow and gcpd (Google Books).
globalThis.P1 = globalThis.P1 || {};
P1.photos = Object.fromEntries([
  'msmarvel', 'runaways', 'youngavengers', 'invincible', 'irredeemable', 'watchmen', 'yearone',
  'owls', 'halloween', 'batwoman', 'thor', 'supergirl', 'surfer', 'vision',
  'miracle', 'raven', 'blackhammer', 'umbrella', 'saga', 'allstar', 'daredevil',
  'hawkeye', 'miles', 'widow', 'gcpd',
].map(id => [id, `covers/${id}.jpg`]));
