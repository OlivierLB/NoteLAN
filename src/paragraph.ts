export function renderParagraph(
  lines: string[],
  preserveLineBreaks: boolean,
  renderInline: (text: string) => string,
): string {
  if (!preserveLineBreaks) return `<p>${renderInline(lines.join(" "))}</p>`;
  return `<p>${lines.map(renderInline).join("<br>")}</p>`;
}
