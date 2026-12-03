// Misfit boots here: it wires the game logic to the page, runs the
// round clock, and moves between rounds after each answer.

import { advanceRound, answerTile, createGame, startRounds, timeOutRound } from './game.js';
import { attachKeyboard } from './input.js';
import { renderGame, updateTimerBar } from './render.js';
import { applyShot } from './shots.js';

const root = document.getElementById('app');
const params = new URLSearchParams(window.location.search);
const seedParam = Number(params.get('seed'));
const seed = Number.isInteger(seedParam) && seedParam > 0 ? seedParam : Date.now() % 100000;
const game = createGame(seed);
const shot = params.get('shot');
const frozen = shot ? applyShot(game, shot) : false;

let advanceTimer = null;

function draw() {
  renderGame(root, game, actions);
}

function scheduleAdvance() {
  if (frozen) return;
  window.clearTimeout(advanceTimer);
  advanceTimer = window.setTimeout(() => actions.onNext(), 3200);
}

const actions = {
  onStart() {
    startRounds(game);
    draw();
  },
  onPick(word) {
    if (game.phase !== 'round') return;
    answerTile(game, word, game.timeLeft);
    draw();
    scheduleAdvance();
  },
  onNext() {
    if (game.phase !== 'feedback') return;
    window.clearTimeout(advanceTimer);
    advanceRound(game);
    draw();
  },
  onRestart() {
    startRounds(game);
    draw();
  },
};

attachKeyboard(game, actions);
draw();

if (!frozen) {
  window.setInterval(() => {
    if (game.phase !== 'round') return;
    game.timeLeft = Math.max(0, game.timeLeft - 0.1);
    updateTimerBar(game);
    if (game.timeLeft <= 0) {
      timeOutRound(game);
      draw();
      scheduleAdvance();
    }
  }, 100);
}
