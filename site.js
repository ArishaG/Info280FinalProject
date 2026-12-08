// Tracks which games are finished. Each finished game unlocks one keyword for the Final Round.
window.GameRoom = (() => {
  const KEY = 'gameroom-finished-v1';
  const KEYWORDS = {
    'still-here': { word: 'AWARENESS', game: 'Still Here' },
    'cooldown-groups': { word: 'CONFLICT', game: 'Cooldown Groups' },
    'safe-space-mini': { word: 'TRUST', game: 'Safe Space Mini' },
    'escalate': { word: 'ADVOCACY', game: 'Escalate' }
  };

  function finished() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  }

  function complete(id) {
    const done = finished();
    if (done[id] || !KEYWORDS[id]) return;
    done[id] = true;
    try { localStorage.setItem(KEY, JSON.stringify(done)); } catch { /* storage unavailable */ }
    toast(KEYWORDS[id].word);
  }

  function toast(word) {
    document.querySelector('.gr-toast')?.remove();
    const box = document.createElement('div');
    box.className = 'gr-toast';
    box.setAttribute('role', 'status');
    const text = document.createElement('span');
    text.append('Keyword unlocked: ');
    const strong = document.createElement('strong');
    strong.textContent = word;
    text.append(strong);
    const link = document.createElement('a');
    link.href = '../final-round/index.html';
    link.textContent = 'Final Round';
    const close = document.createElement('button');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss');
    close.textContent = '×';
    close.addEventListener('click', () => box.remove());
    box.append(text, link, close);
    document.body.append(box);
  }

  return { KEYWORDS, finished, complete };
})();
