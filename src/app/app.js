import { sample } from './sample.js';
import { repair } from './actions.js';
import { homeScreen } from './home.js';
import { sessionScreen } from './session.js';
import { gapsScreen } from './gaps.js';
import { gapScreen } from './gap.js';
import { deckScreen } from './deck.js';
import { cardScreen } from './card-form.js';
import { progressScreen } from './progress.js';
import { settingsScreen } from './settings.js';

const common = { id: 'str', updatedAt: 'num', sample: { opt: 'bool' } };
const gap = { ...common, name: 'str', asked: 'num', of: 'num', rating: { oneOf: [0, 1, 2, 3, 4] } };
const deck = { ...common, gapId: 'str', name: 'str', starter: { opt: 'str' } };
const card = {
  ...common, deckId: 'str', front: 'str', back: 'str', tags: 'str', interval: 'num', ease: 'num',
  reps: 'num', due: 'str', againTotal: 'num', origin: { opt: 'num' },
};
const review = {
  ...common, cardId: 'str', gapId: 'str', day: 'str', rating: { oneOf: ['Again', 'Hard', 'Good', 'Easy'] },
  introduced: 'bool', overdue: 'bool',
};

export const app = {
  slug: 'gap-drill',
  name: 'Gap Drill',
  about: 'Spaced-repetition flashcards for the skills a job asks for and you are still building. It goes with Chapter 1 of RECRUITED, where you count which skills repeat across twenty postings, and the skills round in Chapter 8.',
  defaults: { newPerDay: 10 },
  settingsSpec: { newPerDay: 'num' },
  collections: { gaps: gap, decks: deck, cards: card, reviews: review },
  labels: { gaps: 'gaps', decks: 'decks', cards: 'cards', reviews: 'ratings' },
  repair,
  sample,
  explain: {
    what: "Gap Drill turns the skills a job asks for, and you are still building, into short flashcard drills. It uses spaced repetition: cards you know come back rarely, cards you miss come back soon, and a session stops after ten minutes so it stays a daily habit.",
    steps: [
      "Open My Gaps and add a skill you keep seeing in job postings.",
      "Give it a starter deck or write your own cards: a question on the front, the answer on the back.",
      "Open Drill and press Start. Press Space to reveal the answer, then 1 to 4 to rate how well you knew it.",
      "Come back each day: the app picks the cards that are due.",
      "Open Progress to see which gaps are closing and which need more work.",
    ],
    preview: "gaps",
  },
  ai: {
    queries: [
      "Which skill gap should I drill first, based on my decks?",
      "Write five flashcards for the basics of Kubernetes networking.",
      "Explain spaced repetition and why short daily drills work.",
      "Turn this job posting's missing skills into a two-week study plan.",
      "Give me a quick quiz on SQL joins, one question at a time.",
      "How do I know when a gap is closed well enough for an interview?",
      "Suggest a small project that proves I learned this skill.",
      "Rewrite my hardest card so the answer is easier to remember.",
      "What is a realistic number of new cards to add each day?",
      "How should I talk about a skill I am still learning in an interview?",
    ],
  },
  routes: [
    { path: '', label: 'Drill', render: homeScreen },
    { path: 'gaps', label: 'My Gaps', render: gapsScreen },
    { path: 'progress', label: 'Progress', render: progressScreen },
    { path: 'settings', label: 'Settings', render: settingsScreen },
    { path: 'session', render: sessionScreen },
    { path: 'gap', render: gapScreen },
    { path: 'deck', render: deckScreen },
    { path: 'card', render: cardScreen },
  ],
};
