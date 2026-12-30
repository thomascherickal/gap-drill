import { h } from '../core/dom.js';
import { tokens } from '../rules/rich.js';

export const rich = (text) => h('div', { class: 'rich' }, tokens(text).map(({ type, text: t }) => {
  if (type === 'block') return h('pre', { class: 'pre' }, h('code', null, t));
  return type === 'code' ? h('code', null, t) : t;
}));
