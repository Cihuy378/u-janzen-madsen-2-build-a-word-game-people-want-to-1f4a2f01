// The rules of Misfit: rounds, scoring, streaks, and ranks.
//
// This file holds pure game logic with no page access, so the deck
// check and the screenshot states can drive a whole game without a
// browser. The page layer reads the state and draws it.

import { PUZZLES } from './deck.js';
import { makeRandom, shuffled } from './random.js';

export const ROUNDS_PER_GAME = 10;
export const ROUND_SECONDS = 20;
export const BASE_POINTS = 100;
export const SPEED_POINTS_PER_SECOND = 3;
export const STREAK_POINTS_EACH = 10;
export const STREAK_POINTS_CAP = 40;

// Starts a fresh game: ten puzzles drawn from the deck, tiles shuffled
// per round, everything driven by one seeded random stream.
export function createGame(seed) {
  const random = makeRandom(seed);
  const puzzles = shuffled(PUZZLES, random).slice(0, ROUNDS_PER_GAME);
  return {
    seed,
    random,
    puzzles,
    phase: 'start', // start, cover, round, feedback, end
    roundIndex: 0,
    tiles: [],
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
    timeLeft: ROUND_SECONDS,
    lastResult: null,
  };
}

export function currentPuzzle(game) {
  return game.puzzles[game.roundIndex];
}

// Deals the four tiles for the current round in shuffled order.
export function dealTiles(game) {
  const puzzle = currentPuzzle(game);
  const words = puzzle.linked.map((word) => ({ word, isMisfit: false }));
  words.push({ word: puzzle.misfit, isMisfit: true });
  game.tiles = shuffled(words, game.random);
  game.timeLeft = ROUND_SECONDS;
  game.phase = 'round';
  return game.tiles;
}

export function startRounds(game) {
  game.roundIndex = 0;
  game.score = 0;
  game.streak = 0;
  game.bestStreak = 0;
  game.correctCount = 0;
  game.lastResult = null;
  return dealTiles(game);
}

// Scores one answer. A correct pick earns the base points, a speed
// bonus for the seconds still on the clock, and a streak bonus that
// grows with each correct answer in a row.
export function answerTile(game, word, timeLeft) {
  const puzzle = currentPuzzle(game);
  const correct = word === puzzle.misfit;
  let points = 0;
  let speedBonus = 0;
  let streakBonus = 0;
  if (correct) {
    speedBonus = Math.max(0, Math.round(timeLeft * SPEED_POINTS_PER_SECOND));
    streakBonus = Math.min(game.streak * STREAK_POINTS_EACH, STREAK_POINTS_CAP);
    points = BASE_POINTS + speedBonus + streakBonus;
    game.score += points;
    game.streak += 1;
    game.bestStreak = Math.max(game.bestStreak, game.streak);
    game.correctCount += 1;
  } else {
    game.streak = 0;
  }
  game.lastResult = {
    correct,
    timedOut: false,
    picked: word,
    points,
    speedBonus,
    streakBonus,
  };
  game.phase = 'feedback';
  return game.lastResult;
}

// Running out of time counts as a miss and still reveals the answer.
export function timeOutRound(game) {
  game.streak = 0;
  game.lastResult = {
    correct: false,
    timedOut: true,
    picked: null,
    points: 0,
    speedBonus: 0,
    streakBonus: 0,
  };
  game.phase = 'feedback';
  return game.lastResult;
}

// Moves to the next round, or ends the game after the tenth.
export function advanceRound(game) {
  if (game.roundIndex + 1 >= ROUNDS_PER_GAME) {
    game.phase = 'end';
    return false;
  }
  game.roundIndex += 1;
  dealTiles(game);
  return true;
}

// The title a finished score earns on the end screen.
export function rankForScore(score) {
  if (score >= 1500) return 'Misfit Master';
  if (score >= 1150) return 'Word Sleuth';
  if (score >= 800) return 'Link Hunter';
  if (score >= 450) return 'Pattern Spotter';
  return 'Word Wanderer';
}
