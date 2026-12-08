# Wall of Wellness (INFO 280)

Open `index.html` in a browser to see the Wall of Wellness. Each sticky note on the board opens a game. The first four entries in `games.js` get pinned; empty spots show "Coming soon".

## Add a game

1. Give your game a unique folder under `games/`, such as `games/my-puzzle/`. Put its starting page in that folder as `index.html` and include any assets it needs.
2. Add an entry in `games.js` with its title, category, short description, path, and initials. Use a relative path such as `games/my-puzzle/index.html`.
3. Open the homepage and play your game from its sticky note before pushing. To add a return link from your game's `index.html`, link to `../../index.html`.

To change which games are pinned, reorder the entries in `games.js`.
