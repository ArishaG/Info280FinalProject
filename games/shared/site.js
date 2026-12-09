// Shared by every game.
// 1. Tracks which games are finished. Each finished game unlocks one keyword for the Final Round.
// 2. Builds the How to play sheet from window.GR_HOWTO, opens it on a first visit,
//    and adds a ? button to the top bar so it can be reopened.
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
    const box = el('div', 'gr-toast');
    box.setAttribute('role', 'status');
    const text = el('span');
    text.append('Keyword unlocked: ', el('strong', '', word));
    const link = el('a', '', 'Final Round');
    link.href = '../final-round/index.html';
    const close = el('button', '', '×');
    close.type = 'button';
    close.setAttribute('aria-label', 'Dismiss');
    close.addEventListener('click', () => box.remove());
    box.append(text, link, close);
    document.body.append(box);
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  // ---------- How to play ----------

  // Keyframes for steps that start at a different time on each tile.
  // stops: [[percent list, css], ...]
  function keyframes(name, stops) {
    return '@keyframes ' + name + '{' + stops.map(([at, css]) => at.map(n => n + '%').join(',') + '{' + css + '}').join('') + '}';
  }

  const DEMOS = {
    // Drag through C, A, L, then diagonally to M.
    path() {
      const letters = 'CALTMSEOR';
      const lit = { 0: 8, 1: 23, 2: 38, 4: 55 };
      let css = '';
      const cells = [...letters].map((ch, i) => {
        if (lit[i] === undefined) return '<span>' + ch + '</span>';
        const a = lit[i];
        css += keyframes('gr-lit' + i, [[[0, a], 'background:transparent'], [[a + 1, 88], 'background:#b9a7e6'], [[95, 100], 'background:transparent']]);
        return '<span style="animation-name:gr-lit' + i + '">' + ch + '</span>';
      }).join('');
      return {
        css,
        html: '<div><div class="d-path"><svg viewBox="0 0 148 148" aria-hidden="true"><polyline points="22,22 74,22 126,22 74,74"/></svg>' +
          cells + '<i class="finger"></i></div><div class="d-word" style="text-align:center">CALM</div></div>'
      };
    },
    // Pick four, they hop one by one, then turn into a group.
    groups() {
      const words = ['Listen', 'Pause', 'Breathe', 'Ask'];
      let css = '';
      const tiles = words.map((w, i) => {
        const a = 8 + i * 8, h = 44 + i * 5;
        css += keyframes('gr-pick' + i, [
          [[0, a], 'background:#e7e4dc;color:#121212;transform:none'],
          [[a + 1, h - 3], 'background:#121212;color:#fff;transform:none'],
          [[h], 'background:#121212;color:#fff;transform:translateY(-10px)'],
          [[h + 4, 94], 'background:#121212;color:#fff;transform:none'],
          [[98, 100], 'background:#e7e4dc;color:#121212;transform:none']
        ]);
        return '<span style="animation-name:gr-pick' + i + '">' + w + '</span>';
      }).join('');
      return { css, html: '<div class="d-groups">' + tiles + '<b>Ways to slow down</b></div>' };
    },
    // Type a word; the yellow square moves along as letters fill in.
    crossword() {
      const word = 'LEARN';
      let css = '';
      const cells = [...word].map((ch, i) => {
        const a = 12 + i * 10;
        css += keyframes('gr-type' + i, [
          [[0, a - 10], 'color:transparent;background:#cfe5ff'],
          [[a - 9, a], 'color:transparent;background:#ffd04d'],
          [[a + 1, 92], 'color:#121212;background:#cfe5ff'],
          [[100], 'color:transparent;background:#cfe5ff']
        ]);
        return '<span style="animation-name:gr-type' + i + '">' + ch + '</span>';
      }).join('');
      return { css, html: '<div><div class="d-xw">' + cells + '</div><div class="d-clue">1A What you do in class</div></div>' };
    },
    // Swap two cards into place, then the order turns green.
    order() {
      return {
        css: '',
        html: '<div class="d-order"><span class="c1"><i>1</i>Night</span><span class="c2"><i>2</i>Noon</span><span class="c3"><i>3</i>Morning</span></div>'
      };
    },
    // Drop a keyword into the blank.
    fill() {
      return {
        css: '',
        html: '<div class="d-fill"><p>Every skill takes</p><em>PRACTICE</em><b style="--dx:0px">PRACTICE</b></div>'
      };
    }
  };

  function setupHowto() {
    const cfg = window.GR_HOWTO;
    if (!cfg) return;
    const demo = DEMOS[cfg.demo]?.();
    if (demo?.css) {
      const style = document.createElement('style');
      style.textContent = demo.css;
      document.head.append(style);
    }

    const sheet = el('div', 'gr-howto');
    sheet.hidden = true;
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    sheet.setAttribute('aria-labelledby', 'gr-howto-title');
    const card = el('div', 'gr-card');
    const x = el('button', 'gr-x', '×');
    x.type = 'button';
    x.setAttribute('aria-label', 'Close');
    const title = el('h2', '', 'How to play');
    title.id = 'gr-howto-title';
    const lede = el('p', 'gr-lede', cfg.lede);
    const stage = el('div', 'gr-demo');
    stage.setAttribute('aria-hidden', 'true');
    if (demo) stage.innerHTML = demo.html;
    const steps = el('ol');
    for (const step of cfg.steps) steps.append(el('li', '', step));
    const play = el('button', 'gr-play', 'Play');
    play.type = 'button';
    card.append(x, title, lede);
    if (demo) card.append(stage);
    card.append(steps, play);
    sheet.append(card);
    document.body.append(sheet);

    let opener = null;
    const seenKey = 'gr-howto-seen-' + cfg.id;
    function open(from) {
      opener = from || null;
      sheet.hidden = false;
      // Restart the demo from the top each time the sheet opens.
      stage.innerHTML = demo ? demo.html : '';
      play.focus({ preventScroll: true });
    }
    function close() {
      sheet.hidden = true;
      try { localStorage.setItem(seenKey, '1'); } catch { /* storage unavailable */ }
      opener?.focus({ preventScroll: true });
    }
    x.addEventListener('click', close);
    play.addEventListener('click', close);
    sheet.addEventListener('click', e => { if (e.target === sheet) close(); });
    // Keys pressed while the sheet is open never reach the game underneath.
    sheet.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Escape') { e.preventDefault(); close(); }
      if (e.key === 'Tab') {
        const items = [x, play];
        const i = items.indexOf(document.activeElement);
        e.preventDefault();
        items[(i + (e.shiftKey ? items.length - 1 : 1)) % items.length].focus();
      }
    });

    const bar = document.querySelector('.gr-bar');
    if (bar) {
      const help = el('button', 'gr-help', '?');
      help.type = 'button';
      help.setAttribute('aria-label', 'How to play');
      help.addEventListener('click', () => open(help));
      bar.append(help);
    }

    let seen = false;
    try { seen = localStorage.getItem(seenKey) === '1'; } catch { /* storage unavailable */ }
    if (!seen) open();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupHowto);
  else setupHowto();

  return { KEYWORDS, finished, complete };
})();
