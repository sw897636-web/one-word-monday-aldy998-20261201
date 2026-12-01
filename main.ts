// One Word Monday — a make.fun bounty entry.
// Writes exactly one word summing up Monday to /output/entry.txt.
// Deterministic: the same word on every run.
//
// The word: "Undone". A real word needing no gloss, with triple resonance
// in six letters: the weekend *undone* (reversed), *undone* (unfinished —
// the work waiting), and *I am undone* (personal collapse). That last layer
// supplies the wit and warmth a coined negation could not. It stays off the
// exhausted Mond- pun axis, so freshness and a low duplicate profile
// survive. "Unweekend describes the calendar; Undone describes the person
// looking at it."
//
// Revision history: the first build picked "Unweekend" (25/25 self-scored).
// Independent pre-review (deepseek, 2026-12-01) scored it 15/25 — "a label
// for a state, not the state": a negation, not a feeling (C2 2/5), and it
// needed its own pitch to land, failing "stands alone" (C5 2/5). The word
// was swapped to "Undone" on that review; "Unweekend" stays in the table
// below as the demoted former winner, with the review's reasons recorded.

import { mkdirSync, writeFileSync } from "node:fs";

// Candidates scored against the judge's brief, most important criterion
// first: (1) one word/emoji about Monday, (2) instantly recognisable as
// the true Monday feeling, (3) fresh, not the first obvious word,
// (4) wit or warmth, not a flat label, (5) stands alone. Each 1-5.
type Candidate = {
  word: string;
  scores: [number, number, number, number, number];
  reason: string;
};

const CANDIDATES: Candidate[] = [
  {
    word: "Undone",
    scores: [5, 5, 4, 4, 5],
    reason:
      "Triple resonance in one real word: the weekend undone (reversed), " +
      "undone as in unfinished (the work waiting), and 'I am undone' " +
      "(personal collapse on Monday morning). The last layer is the feeling " +
      "itself, not a label for a state — wit with warmth, and a dictionary " +
      "word needs no gloss. Off the exhausted Mond- pun axis, so fresh " +
      "with a low duplicate profile in a 2,453-entry field.",
  },
  {
    word: "Unweekend",
    scores: [4, 2, 4, 3, 2],
    reason:
      "DEMOTED former winner (first build, self-scored 25/25). Pre-review " +
      "(deepseek, 2026-12-01) scored it 15/25: a negation is not a feeling " +
      "— worst misread, 'a non-weekend' is a day off midweek — and it needs " +
      "its own pitch to land, so it fails 'stands alone'. A label for a " +
      "state, not the state.",
  },
  {
    word: "Snoozed",
    scores: [5, 4, 4, 4, 5],
    reason:
      "The alarm snoozed three times — a Monday-morning ritual — but the " +
      "snooze belongs to any morning, not Monday alone.",
  },
  {
    word: "Inboxed",
    scores: [5, 4, 4, 4, 4],
    reason:
      "Monday as the inbox avalanche: concrete and witty, but an inbox pile-up " +
      "is any workday's, and it leans on the reader picturing email.",
  },
  {
    word: "Re-entry",
    scores: [4, 4, 5, 5, 4],
    reason:
      "Re-entering the work atmosphere after the weekend, like a capsule " +
      "coming home — fresh and witty, but the hyphen risks reading as two words.",
  },
  {
    word: "Mondaze",
    scores: [5, 5, 2, 4, 5],
    reason:
      "Monday + daze: instantly felt, but a well-worn pun — in a 2,453-entry " +
      "field it is almost certainly duplicated, and duplicates share one rate.",
  },
  {
    word: "Unpaused",
    scores: [5, 3, 5, 4, 4],
    reason:
      "The weekend paused life; Monday un-pauses it. Fresh coinage, but the " +
      "reader has to work out the pause metaphor before the feeling lands.",
  },
  {
    word: "Rerun",
    scores: [5, 3, 4, 4, 4],
    reason:
      "The week reruns from the top. Witty, but the feeling needs a beat to " +
      "arrive and it could describe any repeated week, not Monday itself.",
  },
  {
    word: "Reboot",
    scores: [5, 3, 3, 3, 4],
    reason:
      "Monday as a system reboot — recognisable, but a generic tech word that " +
      "fits any fresh start, not Monday in particular.",
  },
];

function total(c: Candidate): number {
  return c.scores.reduce((a, b) => a + b, 0);
}

// Highest total wins; ties keep the earliest candidate.
const winner = CANDIDATES.reduce((best, c) =>
  total(c) > total(best) ? c : best,
);

const WORD = winner.word.trim();

// The sealed scorer only accepts 1-16 characters of non-blank UTF-8 text,
// exactly one word. Fail loudly here rather than shipping an invalid entry.
if (WORD.length < 1 || WORD.length > 16) {
  throw new Error(`entry must be 1-16 characters, got ${WORD.length}`);
}
if (/\s/.test(WORD)) {
  throw new Error(`entry must be exactly one word, got ${JSON.stringify(WORD)}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD + "\n", "utf8");
