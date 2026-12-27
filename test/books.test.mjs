import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { groupBooks, normalizeISBN } from "../lib/books.mjs";

test("ISBN-10 and ISBN-13 identify one edition", () => {
  assert.equal(normalizeISBN("1838430202"), "9781838430207");
  assert.equal(normalizeISBN("978-1-83843-020-7"), "9781838430207");
  assert.equal(normalizeISBN("0 8044 2957 x"), "9780804429573");
  assert.equal(normalizeISBN("9791090636071"), "9791090636071");
});

test("reject invalid check digits, lengths and prefixes", () => {
  for (const isbn of ["1838430203", "9781838430202", "123", "4006381333931"]) {
    assert.throws(() => normalizeISBN(isbn), /Invalid ISBN/);
  }
});

const current = { isbn: "9781838430207", finished: null };
const previous = { isbn: "9780375704024", finished: "2025-03" };

test("current reading stays out of the yearly totals until finished", () => {
  const other = { isbn: "9780593318171", finished: "2026-03" };
  const { reading, years } = groupBooks([current, previous, other]);
  assert.deepEqual(reading, [current]);
  assert.deepEqual(years, {
    2025: { "2025-03": [previous] },
    2026: { "2026-03": [other] },
  });
  const done = { ...current, finished: "2026-03" };
  assert.deepEqual(groupBooks([done, other]).years["2026"]["2026-03"], [
    done,
    other,
  ]);
});

test("reject duplicates and invalid reading months", () => {
  assert.throws(() => groupBooks([current, current]), /unique/);
  for (const finished of ["2026-00", "2026-13", "2026-01-10", undefined]) {
    assert.throws(() => groupBooks([{ ...current, finished }]), /YYYY-MM/);
  }
});

test("the reading log has valid records and local cover files", () => {
  const books = JSON.parse(
    readFileSync(new URL("../data/books.json", import.meta.url)),
  );
  groupBooks(books);
  for (const book of books) {
    assert.ok(book.title.trim() && book.author.trim(), book.isbn);
    if (book.cover) {
      assert.match(book.cover, /^\/books\/\d{13}\.(jpg|png|webp)$/);
      assert.ok(
        existsSync(new URL("../public" + book.cover, import.meta.url)),
        book.cover,
      );
    }
  }
});
