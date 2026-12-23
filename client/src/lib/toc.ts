export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** Add stable ids to h2/h3 tags so a table of contents can jump to them. */
export function annotateHeadings(html: string): { html: string; items: TocItem[] } {
  const items: TocItem[] = [];
  const used = new Set<string>();
  const next = html.replace(/<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/gi, (full, level, attrs = '', inner) => {
    if (/\sid\s*=/.test(attrs)) return full;
    const text = String(inner).replace(/<[^>]+>/g, '').trim();
    let id = slugifyHeading(text) || `section-${items.length + 1}`;
    if (used.has(id)) {
      let n = 2;
      while (used.has(`${id}-${n}`)) n += 1;
      id = `${id}-${n}`;
    }
    used.add(id);
    items.push({ id, text, level: Number(level) });
    return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
  });
  return { html: next, items };
}
