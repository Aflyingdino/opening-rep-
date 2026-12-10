import { Chess } from './chess.js';
import { OPENINGS } from './vienna-data.js';

const opening = OPENINGS[0];
const FILES = 'abcdefgh';

let nodeSeq = 0;
function indexTree(node, parent, chess) {
  node.id = nodeSeq++;
  node.parent = parent || null;
  node.fenBefore = chess.fen();
  const move = chess.move(node.san);
  node.fenAfter = chess.fen();
  node.uci = move.from + move.to + (move.promotion || '');
  node.from = move.from;
  node.to = move.to;
  node.color = move.color;
  node.isUserMove = node.color === 'w';
  node.children = node.children || [];
  node.ply = parent ? parent.ply + 1 : 1;
  for (const c of node.children) indexTree(c, node, chess);
  chess.undo();
}
const rootChess = new Chess();
indexTree(opening.tree, null, rootChess);

function allNodes(node = opening.tree, out = []) {
  out.push(node);
  for (const c of node.children) allNodes(c, out);
  return out;
}
const NODES = allNodes();
const VARIATIONS = NODES.filter(n => n.lineName);
const LEAVES = NODES.filter(n => n.children.length === 0);

function pathTo(node) {
  const path = [];
  let cur = node;
  while (cur) { path.unshift(cur); cur = cur.parent; }
  return path;
}
function chessAt(node) {
  return new Chess(node ? node.fenAfter : new Chess().fen());
}

const STORE_KEY = 'openingrep.mistakes.v1';
const PROGRESS_KEY = 'openingrep.progress.v1';
function loadJSON(key) { try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; } }
function saveJSON(key, val) { localStorage.setItem(key, JSON.stringify(val)); }
function mistakeKey(node) { return node.fenBefore.split(' ').slice(0, 2).join(' ') + '|' + node.san; }
function addMistake(node, lineLabel) {
  const store = loadJSON(STORE_KEY);
  const key = mistakeKey(node);
  store[key] = store[key] || { count: 0, san: node.san, fen: node.fenBefore, nodeId: node.id, line: lineLabel };
  store[key].count += 1;
  store[key].last = Date.now();
  saveJSON(STORE_KEY, store);
}
function reduceMistake(node) {
  const store = loadJSON(STORE_KEY);
  const key = mistakeKey(node);
  if (store[key]) {
    store[key].count -= 1;
    if (store[key].count <= 0) delete store[key];
    saveJSON(STORE_KEY, store);
  }
}
function findMistakeNode(item) {
  const fenPrefix = item.fen.split(' ').slice(0, 2).join(' ');
  return NODES.find(n => n.san === item.san && n.fenBefore.split(' ').slice(0, 2).join(' ') === fenPrefix);
}
function mistakeList() {
  const store = loadJSON(STORE_KEY);
  return Object.values(store).sort((a, b) => b.count - a.count);
}
function progress() { return loadJSON(PROGRESS_KEY); }
function bumpProgress(field) {
  const p = progress();
  p[field] = (p[field] || 0) + 1;
  saveJSON(PROGRESS_KEY, p);
}

const state = {
  screen: 'home',
  path: [],
  selected: null,
  orientation: 'w',
  train: null,
  mistakeSession: null,
  selectedVariations: new Set(['mainline']),
  viewNode: null,
};

const START_NODE = {
  fenAfter: 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1',
  eval: 0.3,
  note: 'Nothing played yet. The Vienna Game begins with 1.e4 — play it on the board or use the arrow keys to step through the repertoire. At any point you can branch into sidelines using the panel on the right.',
  ply: 0,
  color: 'b',
  san: '',
  lineName: null,
  parent: null,
};
START_NODE.children = [opening.tree];
function currentNode() { return state.path.length ? state.path[state.path.length - 1] : START_NODE; }

function renderPosition(fen) {
  const chess = new Chess(fen);
  return chess.board();
}
function squareColor(file, rank) {
  return (file + rank) % 2 === 1 ? 'dark' : 'light';
}
function arrowSvg(arrows, highlights) {
  if (!arrows?.length && !highlights?.length) return '';
  const sq = s => [(FILES.indexOf(s[0]) + 0.5) * 12.5, (8 - parseInt(s[1]) + 0.5) * 12.5];
  const items = [];
  for (const h of highlights || []) {
    const [x, y] = sq(h);
    items.push(`<rect x="${x - 6.25}" y="${y - 6.25}" width="12.5" height="12.5" fill="rgba(224,138,56,0.30)"/>`);
  }
  for (const [from, to] of arrows || []) {
    const [x1, y1] = sq(from), [x2, y2] = sq(to);
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const ex = x2 - ux * 2.2, ey = y2 - uy * 2.2;
    items.push(`<line x1="${x1}" y1="${y1}" x2="${ex}" y2="${ey}" stroke="rgba(224,138,56,0.85)" stroke-width="2.6" stroke-linecap="round"/>`);
    const px = -uy, py = ux;
    items.push(`<polygon points="${x2},${y2} ${ex + px * 2.4},${ey + py * 2.4} ${ex - px * 2.4},${ey - py * 2.4}" fill="rgba(224,138,56,0.85)"/>`);
  }
  return `<svg class="arrows" viewBox="0 0 100 100">${items.join('')}</svg>`;
}
function boardHtml(fen, opts = {}) {
  const rows = renderPosition(fen);
  const squares = [];
  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const rank = 8 - r;
      const sqName = FILES[f] + rank;
      const piece = rows[r][f];
      const light = squareColor(f, rank) === 'light';
      const cls = ['square', light ? 'light' : 'dark'];
      if (opts.lastMove && (opts.lastMove[0] === sqName || opts.lastMove[1] === sqName)) cls.push('last');
      if (opts.selected === sqName) cls.push('selected');
      if (opts.targets?.includes(sqName)) cls.push('target');
      const coordF = r === 7 ? `<span class="coord file">${FILES[f]}</span>` : '';
      const coordR = f === 0 ? `<span class="coord rank">${rank}</span>` : '';
      const isMoved = opts.lastMove && opts.lastMove[1] === sqName;
      const img = piece ? `<img class="piece ${isMoved ? 'piece-drop' : ''}" src="pieces/${piece.color}${piece.type.toUpperCase()}.svg" alt="">` : '';
      squares.push(`<div class="${cls.join(' ')}" data-square="${sqName}">${img}${coordR}${coordF}</div>`);
    }
  }
  return `<div class="board-inner">${squares.join('')}${arrowSvg(opts.arrows, opts.highlights)}</div>`;
}

function moveListHtml(path, currentIdx, clickable = true) {
  const items = [];
  for (let i = 0; i < path.length; i++) {
    const n = path[i];
    const num = n.color === 'w' ? `<span class="mvnum">${Math.floor(n.ply / 2) + 1}.</span>` : '';
    items.push(`<span class="mv ${i === currentIdx ? 'current' : ''}" ${clickable ? `data-jump="${i}"` : ''}>${num}${n.san}</span>`);
  }
  return items.join(' ');
}

function render() {
  const app = document.querySelector('#app');
  if (state.screen === 'home') app.innerHTML = homeHtml();
  else if (state.screen === 'train') app.innerHTML = trainScreenHtml();
  else if (state.screen === 'mistakes') app.innerHTML = mistakesHtml();
  else app.innerHTML = exploreHtml();
  bindEvents();
}

function homeHtml() {
  const mistakes = mistakeList().length;
  return `
  <div class="app-shell">
    <header class="topbar">
      <div class="brand"><div class="brand-mark">♞</div><div class="brand-name">Opening Rep</div></div>
    </header>
    <main class="home">
      <div class="eyebrow">White repertoire</div>
      <h1>Vienna Game</h1>
      <p class="train-sub">1.e4 e5 2.Nc3 — ${NODES.length} positions, every move with the idea behind it.</p>
      <div class="home-grid">
        <button class="home-card" data-nav="explore">
          <div class="home-card-title">Study</div>
          <p>Browse the lines. Every move explained, branch into any variation.</p>
          <span class="home-go">Open →</span>
        </button>
        <button class="home-card" data-nav="train">
          <div class="home-card-title">Practice</div>
          <p>Memorise by repetition — learn, recall, solo. Pick any variations to mix.</p>
          <span class="home-go">Start →</span>
        </button>
        <button class="home-card" data-nav="mistakes">
          <div class="home-card-title">Trouble spots ${mistakes ? `<span class="count bad">${mistakes}</span>` : ''}</div>
          <p>Drill the moves you get wrong most, until they're gone.</p>
          <span class="home-go">Drill →</span>
        </button>
      </div>
    </main>
  </div>
  <div class="toast" id="toast"></div>`;
}

function shellHtml(inner) {
  const mistakes = mistakeList().length;
  return `
  <div class="app-shell">
    <header class="topbar">
      <div class="brand"><div class="brand-mark">♞</div><div class="brand-name">Opening Rep</div></div>
      <div class="brand-sub">personal opening trainer</div>
    </header>
    <div class="layout3">
      <nav class="sidenav">
        <button class="snv" data-nav="home">&larr; Menu</button>
        <button class="snv ${state.screen === 'explore' ? 'active' : ''}" data-nav="explore">Study</button>
        <button class="snv ${state.screen === 'train' ? 'active' : ''}" data-nav="train">Practice</button>
        <button class="snv ${state.screen === 'mistakes' ? 'active' : ''}" data-nav="mistakes">Trouble spots ${mistakes ? `<span class="count bad">${mistakes}</span>` : ''}</button>
      </nav>
      ${inner}
    </div>
  </div>
  <div class="toast" id="toast"></div>`;
}

function exploreHtml() {
  const node = currentNode();
  const chess = chessAt(node);
  const idx = state.path.length - 1;
  const evalPct = Math.min(92, Math.max(8, 50 + node.eval * 18));
  const children = node.children;
  const mainlineLabel = displayName(node);
  const inner = `
    <main class="main">
      <div class="breadcrumb"><span>Vienna Game</span><span>›</span><span class="current">Study &amp; explore</span></div>
      <div class="main-title-row">
        <div>
          <div class="eyebrow">Studying · Vienna Game · White</div>
          <h1>${esc(displayName(node))}</h1>
        </div>
      </div>
      <div class="explore-grid">
        <div>
          <div class="board-wrap">
            <div class="board" id="board">${boardHtml(node.fenAfter, { lastMove: node.parent && node.from ? [node.from, node.to] : null, arrows: node.arrows, selected: state.selected })}</div>
            <div class="board-under">
              <div class="turn-pill">${chess.turn() === 'w' ? 'White' : 'Black'} to move</div>
              <div class="board-actions">
                <button data-action="first" ${!state.path.length ? 'disabled' : ''}>|‹</button>
                <button data-action="prev" ${!state.path.length ? 'disabled' : ''}>‹</button>
                <button data-action="next" ${!children.length ? 'disabled' : ''}>›</button>
                <button data-action="last" ${!children.length ? 'disabled' : ''}>›|</button>
                <button data-autoplay="true" title="Play through the line">▶</button>
              </div>
            </div>
          </div>
          ${state.path.length ? `<div class="move-panel">
            <div class="tag">Line</div>
            <div class="move-seq">${moveListHtml(state.path, idx)}</div>
          </div>` : ''}
          <div class="lesson">
            <div>
              <p>${esc(node.note)}</p>
            </div>
          </div>
        </div>
        <div class="eval-col">
          <div class="eval-card">
            <div class="eval-top"><strong>Evaluation</strong><span class="eval-value">${evalText(node.eval)}</span></div>
            <div class="eval-bar"><div class="eval-fill" style="width:${evalPct}%"></div></div>
            <div class="eval-caption">${node.eval >= 0.4 ? 'White is better' : node.eval >= 0.15 ? 'small pull for White' : node.eval <= -0.15 ? 'Black is fine — theoretical equality' : 'roughly level'}</div>
          </div>
          ${children.length ? `
          <div class="branch-card">
            <div class="branch-title">Where to go next — click a move</div>
            ${children.map((c, i) => `
              <button class="branch-btn" data-branch="${i}">
                <span class="branch-san">${c.color === 'w' ? Math.floor(c.ply / 2) + 1 + '.' : ''}${esc(c.san)}</span>
                <span class="branch-name">${esc(c.lineName || '')}</span>
                <span class="branch-eval">${evalText(c.eval)}</span>
              </button>`).join('')}
          </div>` : `<div class="branch-card"><div class="branch-title">End of line</div><p class="branch-end">You reached the end of this variation. Practice it to lock it in.</p><button class="primary" data-practice-line="true">Practice this line</button></div>`}
        </div>
      </div>
    </main>`;
  return shellHtml(inner);
}

function trainSetupHtml() {
  const sel = state.selectedVariations;
  const rows = VARIATIONS.map(v => {
    return `<div class="var-row">
      <input type="checkbox" data-var-check="${v.id}" ${sel.has(String(v.id)) ? 'checked' : ''}>
      <button class="var-name var-link" data-line-var="${v.id}" title="Practice this exact line start to finish">${esc(v.lineName)}</button>
      <span class="var-depth">practice →</span>
    </div>`;
  }).join('');
  const inner = `
  <main class="main">
    <div class="breadcrumb"><span>Vienna Game</span><span>›</span><span class="current">Train lines</span></div>
    <h1 class="train-h">Practice the Vienna</h1>
    <p class="train-sub">Two steps: pick what, then pick how.</p>
    <div class="train-grid">
      <div class="train-setup-card">
        <div class="setup-title"><span class="step-num">1</span> Tick variations to mix — or click a name to practice that exact line</div>
        <label class="var-row mainline-row">
          <input type="checkbox" data-var-check="mainline" ${sel.has('mainline') ? 'checked' : ''}>
          <span class="var-name">Main line (recommended start)</span>
          <span class="var-depth">core</span>
        </label>
        ${rows}
      </div>
      <div class="train-setup-card">
        <div class="setup-title"><span class="step-num">2</span> Choose how — clicking one starts immediately</div>
        <div class="mode-list">
          <button class="mode" data-start-mode="progression"><div class="mode-icon">⇢</div><div class="mode-text"><strong>Full progression</strong><span>Learn move by move → recall test → solo. The complete repetition cycle.</span></div></button>
          <button class="mode" data-start-mode="teach"><div class="mode-icon">↗</div><div class="mode-text"><strong>Teach me</strong><span>Each move explained and shown, you play it. First contact with a line.</span></div></button>
          <button class="mode" data-start-mode="quiz"><div class="mode-icon">✓</div><div class="mode-text"><strong>Test my recall</strong><span>You must find the moves — explanations only after you answer.</span></div></button>
          <button class="mode" data-start-mode="solo"><div class="mode-icon">♞</div><div class="mode-text"><strong>Solo run</strong><span>The whole line, no hints at all. The final exam.</span></div></button>
        </div>
      </div>
    </div>
  </main>`;
  return shellHtml(inner);
}

function firstLeaf(node) {
  let n = node;
  while (n.children.length) n = n.children[0];
  return n;
}
function pickLeaf(selSet) {
  const chosen = [];
  function collect(node, inside) {
    const nowInside = inside || selSet.has(String(node.id)) || (node === opening.tree && selSet.has('mainline'));
    if (node === opening.tree) {

    }
    if (nowInside && node !== opening.tree) chosen.push(node);
    for (const c of node.children) collect(c, nowInside);
  }

  const candidates = LEAVES.filter(leaf => {
    const path = pathTo(leaf);
    return path.some(n => selSet.has(String(n.id))) || (selSet.has('mainline') && isMainlineLeaf(leaf));
  });
  const pool = candidates.length ? candidates : LEAVES;
  return pool[Math.floor(Math.random() * pool.length)];
}
function isMainlineLeaf(leaf) {
  let n = opening.tree;
  while (n.children.length) n = n.children[0];
  return n === leaf || pathTo(leaf).every((n, i) => !n.parent || n.parent.children[0] === n);
}

function startSession(mode, leaf, stage) {
  const path = pathTo(leaf);
  state.train = {
    mode,
    stage: stage || (mode === 'progression' ? 'teach' : mode),
    linePath: path,
    leaf,
    cursor: 0,
    mistakes: [],
    wrongThisMove: 0,
    showHint: false,
    finished: false,
    awaitingOpponent: false,
    revealNoteIdx: -1,
    started: Date.now(),
  };
  state.screen = 'train';
  state.viewNode = null;
  advanceOpponent();
}

function advanceOpponent() {
  const t = state.train;
  if (!t) return;

  while (t.cursor < t.linePath.length && !t.linePath[t.cursor].isUserMove) {
    t.cursor++;
    t.awaitingOpponent = true;
  }
  if (t.cursor >= t.linePath.length) t.finished = true;
}

function trainScreenHtml() {
  if (!state.train) return trainSetupHtml();
  const t = state.train;
  const played = t.linePath.slice(0, t.cursor);
  const currentPosNode = played.length ? played[played.length - 1] : null;
  const fen = currentPosNode ? currentPosNode.fenAfter : new Chess().fen();
  const nextNode = t.linePath[t.cursor];
  const waiting = !t.finished && nextNode;
  const teach = t.stage === 'teach';
  const quiz = t.stage === 'quiz';
  const arrows = teach && waiting && nextNode?.isUserMove ? [[nextNode.from, nextNode.to]] : (currentPosNode?.arrows || null);
  const stageNames = { teach: 'Learning — play the highlighted move', quiz: 'Recall — find the right move', solo: 'Solo — no hints' };
  const noteNode = t.revealNoteIdx >= 0 ? t.linePath[t.revealNoteIdx] : (teach && waiting ? nextNode : null);
  const progressPct = Math.round((t.cursor / t.linePath.length) * 100);
  const lastMove = played.length ? [played[played.length - 1].from, played[played.length - 1].to] : null;

  let banner = '';
  if (t.finished) {
    const wrongs = t.mistakes.length;
    banner = `<div class="banner good"><strong>Line complete.</strong> ${wrongs === 0 ? 'Clean run — no mistakes.' : `${wrongs} mistake${wrongs > 1 ? 's' : ''} this run.`}
      <div class="banner-actions">
        ${t.mode === 'progression' && t.stage !== 'solo' ? `<button class="primary small" data-next-stage="true">Next stage: ${t.stage === 'teach' ? 'recall test' : 'solo'} →</button>` : ''}
        <button class="secondary" data-retry="true">Repeat line</button>
        <button class="secondary" data-newline="true">New random line</button>
        <button class="secondary" data-exit-train="true">Back to setup</button>
      </div></div>`;
  } else if (t.lastFeedback === 'wrong') {
    banner = `<div class="banner bad"><strong>Not the repertoire move.</strong> ${t.wrongThisMove > 1 ? `The move is <b>${esc(nextNode.san)}</b> — play it to continue.` : 'Try again.'}</div>`;
  } else if (t.lastFeedback === 'correct') {
    banner = `<div class="banner ok"><strong>Correct.</strong></div>`;
  }
  const mistakeCount = t.mistakes.length;
  const inner = `
  <main class="main">
    <div class="breadcrumb"><span>Vienna Game</span><span>›</span><span class="current">Training — ${esc(t.leaf.lineName || 'main line')}</span></div>
    <div class="train-head">
      <div>
        <div class="eyebrow">${stageNames[t.stage] || ''}${t.mode === 'progression' ? ` · stage ${t.stage === 'teach' ? 1 : t.stage === 'quiz' ? 2 : 3} of 3` : ''}</div>
        <h1 class="train-h2">${esc(displayName(t.leaf))}</h1>
      </div>
      <button class="secondary" data-exit-train="true">End session</button>
    </div>
    ${banner}
    <div class="explore-grid">
      <div>
        <div class="board-wrap">
          <div class="board" id="board">${boardHtml(fen, { lastMove, arrows, selected: state.selected })}</div>
          <div class="board-under">
            <div class="turn-pill big">${t.finished ? 'Line finished' : waiting ? 'Your move — play it on the board' : '…'}</div>
            <div class="board-actions"><button data-hint="true" ${teach ? 'disabled' : ''}>hint</button><button data-restart-line="true">↺</button></div>
          </div>
        </div>
        <div class="move-panel">
          <div class="tag">Line</div>
          <div class="move-seq">${moveListHtml(played, played.length - 1, false)}${!t.finished ? '<span class="mv dim"> …</span>' : ''}</div>
        </div>
        <div class="lesson">
          <div>
            ${noteNode ? `<h2>${esc(displayName(noteNode))}</h2><p>${esc(noteNode.note)}</p>` : quiz || t.stage === 'solo' ? `<h2>No hints in this mode</h2><p>Play the move you believe belongs to the repertoire. The ideas behind each move are shown after the line or when you use the hint button.</p>` : ''}
          </div>
        </div>
      </div>
      <div class="eval-col">
        <div class="eval-card">
          <div class="eval-top"><strong>Progress</strong><span class="eval-value">${progressPct}%</span></div>
          <div class="session-stats">
            <div class="ss-row"><span>Moves played</span><b>${played.length}/${t.linePath.length}</b></div>
            <div class="ss-row"><span>Mistakes</span><b class="${mistakeCount ? 'bad' : ''}">${mistakeCount}</b></div>
            <div class="ss-row"><span>Mode</span><b>${esc(t.mode)}</b></div>
          </div>
        </div>

      </div>
    </div>
  </main>`;
  return shellHtml(inner);
}

function mistakesHtml() {
  const list = mistakeList();
  const ms = state.mistakeSession;
  if (ms) return mistakeSessionHtml(ms);
  const rows = list.map((m, i) => {
    const node = findMistakeNode(m);
    return `<div class="miss-row">
      <div class="miss-count">${m.count}×</div>
      <div class="miss-body"><strong>${esc(m.san)}</strong><span>${esc(m.line || 'Vienna line')}</span></div>
      <button class="secondary small" data-drill="${i}">Drill</button>
    </div>`;
  }).join('');
  const inner = `
  <main class="main">
    <div class="breadcrumb"><span>Vienna Game</span><span>›</span><span class="current">Trouble spots</span></div>
    <h1 class="train-h">The moves you get wrong most</h1>
    <p class="train-sub">Every wrong attempt in training is recorded. Drill a position and the correct answer reduces its count — clear them all to empty the list.</p>
    ${list.length ? `<div class="miss-list">${rows}</div><div style="margin-top:20px"><button class="primary" style="width:auto" data-drill-all="true">Drill all ${list.length} positions →</button></div>` : `<div class="empty-state">No trouble spots yet. Train some lines and the moves you miss will collect here automatically.</div>`}
  </main>`;
  return shellHtml(inner);
}

function mistakeSessionHtml(ms) {
  const item = ms.queue[ms.index];
  const node = findMistakeNode(item);
  const chess = new Chess(node.fenBefore);
  const reveal = ms.revealed;
  const inner = `
  <main class="main">
    <div class="breadcrumb"><span>Trouble spots</span><span>›</span><span class="current">Drill ${ms.index + 1} of ${ms.queue.length}</span></div>
    <div class="train-head"><div><div class="eyebrow">You have missed this move ${item.count} time${item.count > 1 ? 's' : ''}</div><h1 class="train-h2">Find the repertoire move for White</h1></div><button class="secondary" data-exit-miss="true">End drill</button></div>
    ${ms.feedback === 'wrong' ? `<div class="banner bad"><strong>Still not it.</strong> ${ms.wrong > 1 ? `The move is <b>${esc(node.san)}</b> — play it.` : 'Look at the position again.'}</div>` : ''}
    <div class="explore-grid">
      <div>
        <div class="board-wrap">
          <div class="board" id="board">${boardHtml(node.fenBefore, { selected: state.selected, arrows: ms.wrong > 1 || reveal ? [[node.from, node.to]] : null })}</div>
          <div class="board-under"><div class="turn-pill">White to move</div><div class="board-actions"><button data-skip-miss="true">skip →</button></div></div>
        </div>
        <div class="lesson" style="margin-top:22px"><div>${reveal || ms.wrong > 0 ? `<h2>${esc(displayName(node))}</h2><p>${esc(node.note)}</p>` : `<h2>Position drill</h2><p>Play the correct repertoire move on the board. The explanation appears after your first attempt.</p>`}</div></div>
      </div>
      <div class="eval-col"><div class="eval-card"><div class="eval-top"><strong>Drill</strong><span class="eval-value">${ms.index + 1}/${ms.queue.length}</span></div><div class="session-stats"><div class="ss-row"><span>Remaining after this</span><b>${ms.queue.length - ms.index - 1}</b></div><div class="ss-row"><span>Mistake count</span><b class="bad">${item.count}</b></div></div></div></div>
    </div>
  </main>`;
  return shellHtml(inner);
}

function toast(text) {
  const el = document.querySelector('#toast');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2400);
}
let audioCtx = null;
function playSound(capture) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain); gain.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.value = capture ? 160 : 220;
    gain.gain.setValueAtTime(0.28, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + (capture ? 0.16 : 0.11));
    osc.start(t); osc.stop(t + 0.2);
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.connect(gain2); gain2.connect(audioCtx.destination);
    osc2.type = 'triangle';
    osc2.frequency.value = capture ? 90 : 140;
    gain2.gain.setValueAtTime(0.15, t);
    gain2.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
    osc2.start(t); osc2.stop(t + 0.1);
  } catch {}
}
function displayName(node) {
  let cur = node;
  while (cur) { if (cur.lineName) return cur.lineName; cur = cur.parent; }
  return 'Vienna Game';
}
function evalText(v) { return (v > 0 ? '+' : '') + v.toFixed(1); }
function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

function currentTrainFen() {
  const t = state.train;
  if (!t) return null;
  const played = t.linePath.slice(0, t.cursor);
  return played.length ? played[played.length - 1].fenAfter : new Chess().fen();
}

function handleSquareClick(sq) {
  if (state.screen === 'train' && state.train && !state.train.finished) return trainClick(sq);
  if (state.screen === 'mistakes' && state.mistakeSession) return missClick(sq);
  if (state.selected && state.selected !== sq) return exploreMove(state.selected, sq);
  if (state.selected === sq) { state.selected = null; render(); return; }
  const node = currentNode();
  const chess = chessAt(node);
  const piece = chess.get(sq);
  if (piece && piece.color === chess.turn()) {
    if (node.children.some(c => c.from === sq)) {
      state.selected = sq;
      render();
    }
  }
}

function exploreMove(from, to) {
  const node = currentNode();
  state.selected = null;
  const childIdx = node.children.findIndex(c => c.from === from && c.to === to);
  if (childIdx >= 0) state.path.push(node.children[childIdx]);
  render();
}

function activeMoveContext() {
  if (state.screen === 'train' && state.train && !state.train.finished) {
    const nextNode = state.train.linePath[state.train.cursor];
    if (nextNode && nextNode.isUserMove) return { fen: nextNode.fenBefore, kind: 'train' };
    return null;
  }
  if (state.screen === 'mistakes' && state.mistakeSession) {
    const item = state.mistakeSession.queue[state.mistakeSession.index];
    const node = findMistakeNode(item);
    if (node) return { fen: node.fenBefore, kind: 'mistake' };
    return null;
  }
  if (state.screen === 'explore') {
    return { fen: currentNode().fenAfter, kind: 'explore' };
  }
  return null;
}

function attemptDragMove(from, to) {
  if (from === to) { state.selected = null; render(); return; }
  const ctx = activeMoveContext();
  if (!ctx) return;
  if (ctx.kind === 'train') {
    state.selected = from;
    trainClick(to);
    return;
  }
  if (ctx.kind === 'mistake') {
    state.selected = from;
    missClick(to);
    return;
  }
  exploreMove(from, to);
}

function setupDrag() {
  const board = document.querySelector('#board');
  if (!board) return;
  board.addEventListener('pointerdown', e => {
    const sqEl = e.target.closest('[data-square]');
    if (!sqEl) return;
    const from = sqEl.dataset.square;
    const ctx = activeMoveContext();
    if (!ctx) return;
    const chess = new Chess(ctx.fen);
    const piece = chess.get(from);
    const dragColor = ctx.kind === 'explore' ? chess.turn() : 'w';
    if (!piece || piece.color !== dragColor) return;
    if (ctx.kind === 'explore' && !currentNode().children.some(c => c.from === from)) return;
    const img = sqEl.querySelector('img');
    if (!img) return;
    e.preventDefault();
    const size = sqEl.offsetWidth * 0.9;
    const ghost = img.cloneNode();
    ghost.style.cssText = 'position:fixed;z-index:99;pointer-events:none;width:' + size + 'px;height:' + size + 'px;filter:drop-shadow(2px 4px 3px rgba(0,0,0,.4))';
    document.body.appendChild(ghost);
    const moveGhost = ev => {
      ghost.style.left = (ev.clientX - size / 2) + 'px';
      ghost.style.top = (ev.clientY - size / 2) + 'px';
    };
    moveGhost(e);
    img.style.opacity = '0.35';
    let moved = false;
    const onMove = ev => { if (Math.abs(ev.clientX - e.clientX) + Math.abs(ev.clientY - e.clientY) > 6) moved = true; moveGhost(ev); };
    const onUp = ev => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      ghost.remove();
      if (!moved) return;
      const target = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('[data-square]');
      if (target) attemptDragMove(from, target.dataset.square);
      else render();
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
  });
}

function tryUserMove(sq, expectedNode, onCorrect, onWrong) {
  const chess = new Chess(expectedNode.fenBefore);
  if (!state.selected) {
    const piece = chess.get(sq);
    if (piece && piece.color === 'w') {
      state.selected = sq;
      render();
    }
    return;
  }
  const from = state.selected;
  const to = sq;
  state.selected = null;
  if (from === expectedNode.from && to === expectedNode.to) onCorrect();
  else {

    let legal = false;
    try { legal = !!chess.move({ from, to, promotion: 'q' }); } catch { legal = false; }
    if (legal) onWrong();
    else render();
  }
}

function trainClick(sq) {
  const t = state.train;
  const nextNode = t.linePath[t.cursor];
  if (!nextNode || !nextNode.isUserMove) return;
  tryUserMove(sq, nextNode, () => {
    t.cursor++;
    t.wrongThisMove = 0;
    t.lastFeedback = 'correct';
    playSound(false);
    t.revealNoteIdx = t.cursor - 1;
    reduceIfDrillCredit(nextNode);
    advanceOpponent();
    bumpProgress('movesCorrect');
    render();
    if (!t.finished) flashFeedback();
  }, () => {
    t.wrongThisMove++;
    t.lastFeedback = 'wrong';
    playSound(true);
    t.mistakes.push(nextNode);
    addMistake(nextNode, t.leaf.lineName || 'Vienna line');
    render();
  });
}
function reduceIfDrillCredit() {}

function missClick(sq) {
  const ms = state.mistakeSession;
  const item = ms.queue[ms.index];
  const node = findMistakeNode(item);
  tryUserMove(sq, node, () => {
    reduceMistake(node);
    playSound(false);
    bumpProgress('drillsCorrect');
    toast('Correct — count reduced');
    ms.index++;
    ms.wrong = 0;
    ms.feedback = null;
    state.selected = null;
    if (ms.index >= ms.queue.length) {
      state.mistakeSession = null;
      toast('Drill complete');
    }
    render();
  }, () => {
    ms.wrong++;
    ms.feedback = 'wrong';
    render();
  });
}

function flashFeedback() {
  setTimeout(() => {
    if (state.train && state.train.lastFeedback === 'correct') { state.train.lastFeedback = null; render(); }
  }, 900);
}

function navAction(action) {
  clearInterval(typeof autoplayTimer !== 'undefined' ? autoplayTimer : null);
  const idx = state.path.length - 1;
  if (action === 'first') state.path = [];
  else if (action === 'prev' && idx > 0) state.path.pop();
  else if (action === 'next' && currentNode().children.length) state.path.push(currentNode().children[0]);
  else if (action === 'last') {
    let n = currentNode();
    while (n.children.length) { n = n.children[0]; state.path.push(n); }
  }
  render();
}

let autoplayTimer = null;
function bindEvents() {
  setupDrag();
  document.querySelector('[data-autoplay]')?.addEventListener('click', () => {
    clearInterval(autoplayTimer);
    autoplayTimer = setInterval(() => {
      const n = currentNode();
      if (!n.children.length || state.screen !== 'explore') { clearInterval(autoplayTimer); return; }
      state.path.push(n.children[0]);
      playSound(false);
      render();
    }, 1100);
  });
  document.querySelectorAll('[data-square]').forEach(el =>
    el.addEventListener('click', () => handleSquareClick(el.dataset.square)));
  document.querySelectorAll('[data-action]').forEach(el =>
    el.addEventListener('click', () => navAction(el.dataset.action)));
  document.querySelectorAll('[data-branch]').forEach(el =>
    el.addEventListener('click', () => { state.path.push(currentNode().children[Number(el.dataset.branch)]); render(); }));
  document.querySelectorAll('[data-jump]').forEach(el =>
    el.addEventListener('click', () => { state.path = state.path.slice(0, Number(el.dataset.jump) + 1); render(); }));
  document.querySelectorAll('[data-nav]').forEach(el =>
    el.addEventListener('click', () => {
      const nav = el.dataset.nav;
      if (nav === 'home') { state.screen = 'home'; state.train = null; state.mistakeSession = null; }
      else if (nav === 'train') { state.screen = 'train'; state.train = null; }
      else if (nav === 'mistakes') { state.screen = 'mistakes'; }
      else state.screen = 'explore';
      render();
    }));
  document.querySelector('[data-home]')?.addEventListener('click', () => { state.screen = 'explore'; state.path = []; render(); });
  document.querySelectorAll('[data-var-check]').forEach(el =>
    el.addEventListener('change', () => {
      if (el.checked) state.selectedVariations.add(el.dataset.varCheck);
      else state.selectedVariations.delete(el.dataset.varCheck);
    }));
  document.querySelectorAll('[data-line-var]').forEach(el =>
    el.addEventListener('click', () => {
      const v = NODES.find(n => n.id === Number(el.dataset.lineVar));
      startSession('teach', firstLeaf(v));
      render();
    }));
  document.querySelectorAll('[data-start-mode]').forEach(el =>
    el.addEventListener('click', () => {
      const mode = el.dataset.startMode;
      if (!state.selectedVariations.size) { toast('Select at least one variation'); return; }
      const leaf = pickLeaf(state.selectedVariations);
      startSession(mode, leaf);
      render();
    }));
  document.querySelector('[data-practice-line]')?.addEventListener('click', () => {
    const leaf = currentNode();
    startSession('teach', leaf);
    render();
  });
  document.querySelectorAll('[data-next-stage]').forEach(el =>
    el.addEventListener('click', () => {
      const t = state.train;
      const nextStage = t.stage === 'teach' ? 'quiz' : 'solo';
      startSession('progression', t.leaf, nextStage);
      render();
    }));
  document.querySelectorAll('[data-retry]').forEach(el =>
    el.addEventListener('click', () => { const t = state.train; startSession(t.mode, t.leaf, t.mode === 'progression' ? t.stage : undefined); render(); }));
  document.querySelectorAll('[data-newline]').forEach(el =>
    el.addEventListener('click', () => { const t = state.train; startSession(t.mode, pickLeaf(state.selectedVariations), t.mode === 'progression' ? 'teach' : undefined); render(); }));
  document.querySelectorAll('[data-exit-train]').forEach(el =>
    el.addEventListener('click', () => { state.train = null; render(); }));
  document.querySelectorAll('[data-restart-line]').forEach(el =>
    el.addEventListener('click', () => { const t = state.train; startSession(t.mode, t.leaf, t.mode === 'progression' ? t.stage : undefined); render(); }));
  document.querySelector('[data-hint]')?.addEventListener('click', () => {
    const t = state.train;
    if (!t || t.finished) return;
    const nextNode = t.linePath[t.cursor];
    if (nextNode) { t.revealNoteIdx = Math.max(0, t.cursor - 1); toast(`Hint: the move starts from ${nextNode.from}`); }
  });
  document.querySelectorAll('[data-drill]').forEach(el =>
    el.addEventListener('click', () => {
      const list = mistakeList();
      state.mistakeSession = { queue: [list[Number(el.dataset.drill)]], index: 0, wrong: 0 };
      render();
    }));
  document.querySelector('[data-drill-all]')?.addEventListener('click', () => {
    state.mistakeSession = { queue: mistakeList(), index: 0, wrong: 0 };
    render();
  });
  document.querySelectorAll('[data-exit-miss]').forEach(el =>
    el.addEventListener('click', () => { state.mistakeSession = null; render(); }));
  document.querySelectorAll('[data-skip-miss]').forEach(el =>
    el.addEventListener('click', () => {
      const ms = state.mistakeSession;
      ms.index++;
      ms.wrong = 0;
      ms.feedback = null;
      if (ms.index >= ms.queue.length) state.mistakeSession = null;
      render();
    }));
}

document.addEventListener('keydown', e => {
  if (state.screen !== 'explore') return;
  if (e.key === 'ArrowLeft') navAction('prev');
  if (e.key === 'ArrowRight') navAction('next');
});

render();
