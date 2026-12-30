/** Reads CSV with quoted commas, doubled quotes and line breaks inside quotes. */
export function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  const body = text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  for (let i = 0; i < body.length; i += 1) {
    const ch = body[i];
    if (quoted) {
      if (ch !== '"') cell += ch;
      else if (body[i + 1] === '"') cell += body[(i += 1)];
      else quoted = false;
    } else if (ch === '"' && cell === '') quoted = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n') { rows.push([...row, cell]); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell !== '' || row.length) rows.push([...row, cell]);
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

const key = (front, back) => `${front}\u0000${back}`;

/** Turns rows (front, back, tags) into new cards, skipping exact duplicates and empty fronts. */
export function planImport(text, existing) {
  let rows = parseCsv(text);
  if (rows[0]?.[0].trim().toLowerCase() === 'front') rows = rows.slice(1);
  const seen = new Set(existing.map((c) => key(c.front, c.back)));
  const cards = [];
  for (const [front = '', back = '', tags = ''] of rows) {
    const id = key(front.trim(), back.trim());
    if (!front.trim() || seen.has(id)) continue;
    seen.add(id);
    cards.push({ front: front.trim(), back: back.trim(), tags: tags.trim() });
  }
  return { cards, skipped: rows.length - cards.length };
}
