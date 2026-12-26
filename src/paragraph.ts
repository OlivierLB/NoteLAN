export function renderParagraph(
  lines: string[],
  preserveLineBreaks: boolean,
  renderInline: (text: string) => string,
): string {
  if (!preserveLineBreaks) return `<p>${renderInline(lines.join(" "))}</p>`;
  return `<p class="preserve-line-breaks">${renderInline(lines.join("\n"))}</p>`;
}
