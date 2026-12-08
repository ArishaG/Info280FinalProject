// Pins up to four games from games.js as sticky notes. Empty spots show "Coming soon".
// Games marked wide (like the Final Round) get a full-width note under the four.
const SLOTS = 4;
const list = document.querySelector('#notes');
const wide = games.filter(game => game.wide);
const pinned = games.filter(game => !game.wide);

const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

for (let i = 0; i < SLOTS; i++) {
  const game = pinned[i];
  const item = document.createElement('li');
  const note = make(game ? 'a' : 'div', game ? 'note' : 'note empty');
  note.append(make('span', 'tack'));

  if (game) {
    note.href = game.path;
    note.append(make('h2', '', game.title), make('p', '', game.description), make('span', 'go', 'Play →'));
  } else {
    note.setAttribute('aria-label', 'Coming soon');
    note.append(make('h2', '', 'Coming soon'), make('p', '', 'A new game gets pinned here.'));
  }

  note.querySelector('.tack').setAttribute('aria-hidden', 'true');
  item.append(note);
  list.append(item);
}

for (const game of wide) {
  const item = document.createElement('li');
  item.className = 'wide';
  const note = make('a', 'note');
  note.href = game.path;
  note.append(make('span', 'tack'), make('h2', '', game.title), make('p', '', game.description), make('span', 'go', 'Play →'));
  note.querySelector('.tack').setAttribute('aria-hidden', 'true');
  item.append(note);
  list.append(item);
}
