// Drawing Misfit: every screen the player sees.
//
// The renderer reads the game state and rebuilds the page for the
// current phase. Screens are start, cover, round, feedback, and end.
// Word tiles are real buttons, so mouse, touch, and keyboard focus all
// work the same way.

import { KIND_LABELS } from './deck.js';
import { ROUNDS_PER_GAME, ROUND_SECONDS, currentPuzzle, rankForScore } from './game.js';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function titleBlock() {
  const wrap = el('div', 'title-block');
  wrap.appendChild(el('h1', 'game-title', 'MISFIT'));
  wrap.appendChild(el('p', 'hook', 'Three words belong together. One does not. Find the misfit.'));
  return wrap;
}

function exampleTiles() {
  const wrap = el('div', 'example-tiles');
  for (const word of ['cat', 'hat', 'bat']) {
    wrap.appendChild(el('span', 'example-tile', word));
  }
  const odd = el('span', 'example-tile example-misfit', 'cut');
  wrap.appendChild(odd);
  const note = el('p', 'example-note', 'Cat, hat and bat rhyme. Cut is the misfit.');
  const box = el('div', 'example-box');
  box.appendChild(wrap);
  box.appendChild(note);
  return box;
}

function howToPanel() {
  const panel = el('section', 'howto');
  panel.appendChild(el('h2', 'howto-title', 'How to play'));
  const lines = [
    'Each round shows four words. Three of them share one hidden link.',
    'Click the word that does not belong, or press keys 1 to 4.',
    'The link changes kind every round: compound partners, rhymes, same letters, hidden words, shared prefixes.',
    'You have 20 seconds a round. Fast answers and streaks score more.',
    'Ten rounds make one game. Every answer explains the link, right or wrong.',
  ];
  const list = el('ul', 'howto-list');
  for (const line of lines) list.appendChild(el('li', '', line));
  panel.appendChild(list);
  return panel;
}

function startButton(actions, label) {
  const button = el('button', 'primary-button', label);
  button.type = 'button';
  button.addEventListener('click', actions.onStart);
  return button;
}

function renderStart(root, actions) {
  root.appendChild(titleBlock());
  root.appendChild(exampleTiles());
  root.appendChild(howToPanel());
  root.appendChild(startButton(actions, 'Start game'));
}

function renderCover(root, actions) {
  root.appendChild(titleBlock());
  root.appendChild(exampleTiles());
  root.appendChild(el('p', 'cover-line', 'A hidden-link word game in ten quick rounds.'));
  root.appendChild(startButton(actions, 'Start game'));
}

function hud(game) {
  const bar = el('div', 'hud');
  bar.appendChild(el('span', 'hud-chip', `Round ${game.roundIndex + 1} of ${ROUNDS_PER_GAME}`));
  bar.appendChild(el('span', 'hud-chip', `Score ${game.score}`));
  bar.appendChild(el('span', 'hud-chip hud-streak', `Streak ${game.streak}`));
  const timer = el('div', 'timer-track');
  const fill = el('div', 'timer-fill');
  fill.id = 'timer-fill';
  fill.style.width = `${Math.max(0, (game.timeLeft / ROUND_SECONDS) * 100)}%`;
  timer.appendChild(fill);
  bar.appendChild(timer);
  return bar;
}

// Called by the clock loop so the timer bar moves without a full redraw.
export function updateTimerBar(game) {
  const fill = document.getElementById('timer-fill');
  if (!fill) return;
  const share = Math.max(0, Math.min(1, game.timeLeft / ROUND_SECONDS));
  fill.style.width = `${share * 100}%`;
  fill.classList.toggle('timer-low', game.timeLeft <= 5);
}

function tileButton(game, tile, index, actions) {
  const button = el('button', 'tile');
  button.type = 'button';
  const badge = el('span', 'tile-key', String(index + 1));
  const word = el('span', 'tile-word', tile.word);
  button.appendChild(badge);
  button.appendChild(word);
  if (game.phase === 'feedback') {
    button.disabled = true;
    if (tile.isMisfit) button.classList.add('tile-misfit');
    if (game.lastResult && game.lastResult.picked === tile.word && !tile.isMisfit) {
      button.classList.add('tile-wrong');
    }
    if (tile.isMisfit) button.appendChild(el('span', 'tile-tag', 'the misfit'));
  } else {
    button.addEventListener('click', () => actions.onPick(tile.word));
  }
  return button;
}

function feedbackBanner(game) {
  const puzzle = currentPuzzle(game);
  const result = game.lastResult;
  const banner = el('section', 'banner');
  let headline;
  if (result.timedOut) {
    headline = `Time up. The misfit was ${puzzle.misfit}.`;
    banner.classList.add('banner-miss');
  } else if (result.correct) {
    headline = `Correct. +${result.points} points`;
    banner.classList.add('banner-hit');
  } else {
    headline = `Not quite. The misfit was ${puzzle.misfit}.`;
    banner.classList.add('banner-miss');
  }
  banner.appendChild(el('p', 'banner-headline', headline));
  if (result.correct) {
    const parts = [`100 base`, `${result.speedBonus} speed`];
    if (result.streakBonus > 0) parts.push(`${result.streakBonus} streak`);
    banner.appendChild(el('p', 'banner-points', parts.join(' + ')));
  }
  banner.appendChild(el('p', 'banner-kind', KIND_LABELS[puzzle.kind]));
  banner.appendChild(el('p', 'banner-why', puzzle.why));
  return banner;
}

function renderRound(root, game, actions) {
  root.appendChild(hud(game));
  root.appendChild(el('p', 'prompt', 'Which word does not belong?'));
  const grid = el('div', 'tile-grid');
  game.tiles.forEach((tile, index) => grid.appendChild(tileButton(game, tile, index, actions)));
  root.appendChild(grid);
  if (game.phase === 'feedback') {
    root.appendChild(feedbackBanner(game));
    const last = game.roundIndex + 1 >= ROUNDS_PER_GAME;
    const next = el('button', 'primary-button', last ? 'See results' : 'Next round');
    next.type = 'button';
    next.addEventListener('click', actions.onNext);
    root.appendChild(next);
  } else {
    root.appendChild(el('p', 'hint', 'Three of these words share a hidden link.'));
  }
}

function renderEnd(root, game, actions) {
  root.appendChild(el('h1', 'game-title', 'Game over'));
  root.appendChild(el('p', 'rank-title', rankForScore(game.score)));
  root.appendChild(el('p', 'final-score', `${game.score} points`));
  const stats = el('div', 'end-stats');
  stats.appendChild(el('span', 'hud-chip', `Correct ${game.correctCount} of ${ROUNDS_PER_GAME}`));
  stats.appendChild(el('span', 'hud-chip', `Best streak ${game.bestStreak}`));
  root.appendChild(stats);
  root.appendChild(el('p', 'cover-line', 'The link hides in a new place every game.'));
  const again = el('button', 'primary-button', 'Play again');
  again.type = 'button';
  again.addEventListener('click', actions.onRestart);
  root.appendChild(again);
}

// Draws the whole page for the game's current phase.
export function renderGame(root, game, actions) {
  root.textContent = '';
  root.className = 'page phase-' + game.phase;
  if (game.phase === 'cover') renderCover(root, actions);
  else if (game.phase === 'start') renderStart(root, actions);
  else if (game.phase === 'end') renderEnd(root, game, actions);
  else renderRound(root, game, actions);
}
