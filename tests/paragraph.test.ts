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
    "<p>first &lt;line&gt;<br>second &amp; line</p>",
  );
});

test("does not add a break for a single-line paragraph", () => {
  assert.equal(renderParagraph(["one paragraph"], true, escapeHtml), "<p>one paragraph</p>");
});
