/** Splits text into plain, `inline code` and fenced blocks. The screen makes text nodes from these. */
export function tokens(text) {
  const out = [];
  text.split(/```(?:\w*\n)?/).forEach((part, i) => {
    if (i % 2) {
      out.push({ type: 'block', text: part.replace(/\n$/, '') });
      return;
    }
    part.split(/`([^`\n]+)`/).forEach((piece, j) => {
      if (piece) out.push({ type: j % 2 ? 'code' : 'text', text: piece });
    });
  });
  return out;
}
