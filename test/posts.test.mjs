import assert from "node:assert/strict";
import test from "node:test";
import { getPost } from "../lib/posts.mjs";

test("repeated post renders apply syntax highlighting once", () => {
  const slug = "2021-12-15-stripe-elements-filler";
  const { html } = getPost(slug);
  assert.match(html, /<span class="hljs-/);
  assert.equal(getPost(slug).html, html);
});
