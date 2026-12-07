const featured = games.find(game => game.featured) || games[0];

if (featured) {
  document.querySelector('#featured-title').textContent = featured.title;
  document.querySelector('#featured-description').textContent = featured.description;
  const featuredLink = document.querySelector('#featured-link');
  featuredLink.href = featured.path;
  featuredLink.textContent = 'Play ' + featured.title;
}

const cardTemplate = document.querySelector('#game-card');
const gameList = document.querySelector('#game-list');

for (const game of games) {
  const card = cardTemplate.content.cloneNode(true);
  card.querySelector('a').href = game.path;
  card.querySelector('.card-art').textContent = game.initials;
  card.querySelector('.category').textContent = game.category;
  card.querySelector('h3').textContent = game.title;
  card.querySelector('.description').textContent = game.description;
  gameList.append(card);
}
