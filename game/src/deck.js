// The puzzle deck for Misfit.
//
// Every puzzle has three words that share one hidden link and one misfit
// word that breaks it. The "why" sentence is shown to the player after
// every answer, so it has to prove the link in plain words. Link kinds
// rotate through compound partners, rhyme families, anagram sets, hidden
// animals or objects, and shared prefixes, so the trick changes shape
// from round to round.

export const PUZZLES = [
  // Compound partners: three words complete a real compound with the
  // same partner word. The misfit cannot.
  { kind: 'compound', linked: ['flower', 'light', 'set'], misfit: 'table',
    why: 'Sunflower, sunlight and sunset are real words. There is no word suntable.' },
  { kind: 'compound', linked: ['day', 'place', 'mark'], misfit: 'cake',
    why: 'Birthday, birthplace and birthmark are real words. Birthcake is not a word.' },
  { kind: 'compound', linked: ['foot', 'basket', 'base'], misfit: 'chair',
    why: 'Football, basketball and baseball are real words. Chairball is not.' },
  { kind: 'compound', linked: ['bow', 'coat', 'drop'], misfit: 'hat',
    why: 'Rainbow, raincoat and raindrop are real words. Rainhat is not.' },
  { kind: 'compound', linked: ['pan', 'cup', 'cheese'], misfit: 'soup',
    why: 'Pancake, cupcake and cheesecake are real words. Soupcake is not.' },
  { kind: 'compound', linked: ['shelf', 'mark', 'store'], misfit: 'lamp',
    why: 'Bookshelf, bookmark and bookstore are real words. Booklamp is not.' },
  { kind: 'compound', linked: ['tree', 'light', 'bird'], misfit: 'car',
    why: 'Treehouse, lighthouse and birdhouse are real words. Carhouse is not.' },
  { kind: 'compound', linked: ['paste', 'brush', 'ache'], misfit: 'nail',
    why: 'Toothpaste, toothbrush and toothache are real words. Toothnail is not.' },

  // Rhyme families: three words end with the same sound. The misfit
  // may look similar on the page, but it sounds different.
  { kind: 'rhyme', linked: ['cat', 'hat', 'bat'], misfit: 'cut',
    why: 'Cat, hat and bat all end with the same at sound. Cut does not.' },
  { kind: 'rhyme', linked: ['light', 'night', 'bright'], misfit: 'lit',
    why: 'Light, night and bright rhyme. Lit is spelled alike but sounds different.' },
  { kind: 'rhyme', linked: ['cake', 'lake', 'snake'], misfit: 'pack',
    why: 'Cake, lake and snake rhyme. Pack does not.' },
  { kind: 'rhyme', linked: ['moon', 'spoon', 'tune'], misfit: 'book',
    why: 'Moon, spoon and tune rhyme. Book does not.' },
  { kind: 'rhyme', linked: ['tree', 'bee', 'sea'], misfit: 'tie',
    why: 'Tree, bee and sea all end with the ee sound. Tie does not.' },
  { kind: 'rhyme', linked: ['boat', 'coat', 'goat'], misfit: 'boot',
    why: 'Boat, coat and goat rhyme. Boot does not.' },
  { kind: 'rhyme', linked: ['sing', 'ring', 'king'], misfit: 'song',
    why: 'Sing, ring and king rhyme. Song has a different vowel sound.' },
  { kind: 'rhyme', linked: ['blue', 'glue', 'shoe'], misfit: 'blow',
    why: 'Blue, glue and shoe rhyme. Blow does not.' },

  // Anagram sets: three words use exactly the same letters. The misfit
  // swaps one letter for another.
  { kind: 'anagram', linked: ['listen', 'silent', 'enlist'], misfit: 'listed',
    why: 'Listen, silent and enlist use exactly the same six letters. Listed swaps the n for a d.' },
  { kind: 'anagram', linked: ['heart', 'earth', 'hater'], misfit: 'heard',
    why: 'Heart, earth and hater use the same five letters. Heard trades the t for a d.' },
  { kind: 'anagram', linked: ['care', 'race', 'acre'], misfit: 'card',
    why: 'Care, race and acre use the same four letters. Card swaps the e for a d.' },
  { kind: 'anagram', linked: ['stop', 'pots', 'tops'], misfit: 'step',
    why: 'Stop, pots and tops use the same four letters. Step swaps the o for an e.' },
  { kind: 'anagram', linked: ['dear', 'read', 'dare'], misfit: 'deer',
    why: 'Dear, read and dare use the same four letters. Deer has two e letters and no a.' },
  { kind: 'anagram', linked: ['east', 'eats', 'seat'], misfit: 'west',
    why: 'East, eats and seat use the same four letters. West swaps the a for a w.' },
  { kind: 'anagram', linked: ['tea', 'eat', 'ate'], misfit: 'ten',
    why: 'Tea, eat and ate use the same three letters. Ten swaps the a for an n.' },

  // Hidden words: three words hide the same small animal or object
  // inside their spelling. The misfit hides nothing of the kind.
  { kind: 'hidden', linked: ['catalog', 'scatter', 'delicate'], misfit: 'window',
    why: 'Catalog, scatter and delicate each hide the word cat. Window does not.' },
  { kind: 'hidden', linked: ['dogma', 'hotdog', 'dogwood'], misfit: 'catnap',
    why: 'Dogma, hotdog and dogwood each hide the word dog. Catnap hides a cat instead.' },
  { kind: 'hidden', linked: ['plant', 'giant', 'lantern'], misfit: 'bee',
    why: 'Plant, giant and lantern each hide the word ant. Bee does not.' },
  { kind: 'hidden', linked: ['beggar', 'eggplant', 'eggshell'], misfit: 'bacon',
    why: 'Beggar, eggplant and eggshell each hide the word egg. Bacon does not.' },
  { kind: 'hidden', linked: ['bowl', 'growl', 'howl'], misfit: 'bark',
    why: 'Bowl, growl and howl each hide the word owl. Bark does not.' },
  { kind: 'hidden', linked: ['pigeon', 'pigment', 'piglet'], misfit: 'cow',
    why: 'Pigeon, pigment and piglet each hide the word pig. Cow does not.' },
  { kind: 'hidden', linked: ['carrot', 'careful', 'scar'], misfit: 'bus',
    why: 'Carrot, careful and scar each hide the word car. Bus does not.' },

  // Shared prefixes: three words use the same prefix with the same
  // meaning. The misfit only starts with similar letters, or not at all.
  { kind: 'prefix', linked: ['redo', 'replay', 'rebuild'], misfit: 'sing',
    why: 'Redo, replay and rebuild start with re-, meaning again. Sing does not.' },
  { kind: 'prefix', linked: ['unhappy', 'unfair', 'unlock'], misfit: 'uncle',
    why: 'Unhappy, unfair and unlock use un-, meaning not or the opposite. Uncle only starts with the same letters.' },
  { kind: 'prefix', linked: ['preview', 'preheat', 'preschool'], misfit: 'pretty',
    why: 'Preview, preheat and preschool use pre-, meaning before. Pretty only starts with the same letters.' },
  { kind: 'prefix', linked: ['overcook', 'overtake', 'overflow'], misfit: 'oven',
    why: 'Overcook, overtake and overflow use over-, meaning too much or across. Oven does not.' },
  { kind: 'prefix', linked: ['midnight', 'midday', 'midweek'], misfit: 'morning',
    why: 'Midnight, midday and midweek start with mid-, meaning the middle. Morning does not.' },
  { kind: 'prefix', linked: ['disagree', 'disappear', 'dislike'], misfit: 'dish',
    why: 'Disagree, disappear and dislike use dis-, meaning not or the opposite. Dish only starts with the same letters.' },
];

// A short label for each link kind, shown in the feedback banner so the
// player learns what sort of trick just caught them.
export const KIND_LABELS = {
  compound: 'Compound partners',
  rhyme: 'Rhyme family',
  anagram: 'Same letters',
  hidden: 'Hidden word',
  prefix: 'Shared prefix',
};
