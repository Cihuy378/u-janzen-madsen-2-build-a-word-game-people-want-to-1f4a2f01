// Deterministic screenshot states for Misfit.
//
// A shot name in the page address puts the game into a fixed, real
// state reached through the game's own rules: the cover, the how-to
// screen, a round just answered correctly, or a finished game. The
// maker uses these states to take the entry screenshots, and the
// clock stays frozen while one is showing.

import { advanceRound, answerTile, currentPuzzle, startRounds } from './game.js';

export function applyShot(game, shot) {
  if (shot === 'cover') {
    game.phase = 'cover';
    return true;
  }
  if (shot === 'start') {
    game.phase = 'start';
    return true;
  }
  if (shot === 'play') {
    startRounds(game);
    answerTile(game, currentPuzzle(game).misfit, 13.5);
    game.timeLeft = 13.5;
    return true;
  }
  if (shot === 'end') {
    startRounds(game);
    let round = 0;
    while (game.phase !== 'end') {
      const puzzle = currentPuzzle(game);
      if (round < 8) answerTile(game, puzzle.misfit, 12);
      else answerTile(game, puzzle.linked[0], 9);
      round += 1;
      advanceRound(game);
    }
    return true;
  }
  return false;
}
