# INFO 280 Game Room

Open `index.html` in a browser to see the game catalog.

## Add a game

1. Give your game a unique folder under `games/`, such as `games/my-puzzle/`. Put its starting page in that folder as `index.html` and include any assets it needs.
2. Add an entry in `games.js` with its title, category, short description, path, and initials. Use a relative path such as `games/my-puzzle/index.html`.
3. Open the homepage and play your game from its card before pushing. To add a return link from your game's `index.html`, link to `../../index.html`.

To change the featured game, set `featured: true` on its entry and remove that property from the previous feature.
