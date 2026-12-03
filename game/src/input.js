// Keyboard controls for Misfit.
//
// Keys 1 to 4 pick a tile during a round. Enter and Space move the
// game forward on the start, feedback, and end screens. Mouse and
// touch go through the tile buttons themselves.

export function attachKeyboard(game, actions) {
  window.addEventListener('keydown', (event) => {
    if (game.phase === 'round') {
      const index = ['1', '2', '3', '4'].indexOf(event.key);
      if (index >= 0 && game.tiles[index]) {
        actions.onPick(game.tiles[index].word);
      }
      return;
    }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (game.phase === 'start' || game.phase === 'cover') actions.onStart();
    else if (game.phase === 'feedback') actions.onNext();
    else if (game.phase === 'end') actions.onRestart();
  });
}
