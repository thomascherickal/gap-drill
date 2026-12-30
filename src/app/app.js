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
