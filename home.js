// Pins up to four games from games.js as sticky notes. Empty spots show "Coming soon".
const SLOTS = 4;
const list = document.querySelector('#notes');

const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};

for (let i = 0; i < SLOTS; i++) {
  const game = games[i];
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
