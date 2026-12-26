import assert from "node:assert/strict";
import test from "node:test";
import { renderParagraph } from "../src/paragraph";
import { escapeHtml } from "../src/paths";

test("joins soft line breaks as before when disabled", () => {
  assert.equal(renderParagraph(["first line", "second line"], false, escapeHtml), "<p>first line second line</p>");
});

test("renders single line breaks within a paragraph without exposing raw HTML", () => {
  assert.equal(
    renderParagraph(["first <line>", "second & line"], true, escapeHtml),
    '<p class="preserve-line-breaks">first &lt;line&gt;\nsecond &amp; line</p>',
  );
});

test("does not add a break for a single-line paragraph", () => {
  assert.equal(renderParagraph(["one paragraph"], true, escapeHtml), '<p class="preserve-line-breaks">one paragraph</p>');
});


test("keeps multi-line inline formatting in a single render call", () => {
  const render = (text: string) => escapeHtml(text).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  assert.equal(
    renderParagraph(["**first", "second**"], true, render),
    '<p class="preserve-line-breaks"><strong>first\nsecond</strong></p>',
  );
});
