---
name: log-book
description: Look up a book by ISBN-10 or ISBN-13, add it to the blessanmathew.com reading log, or mark a current book as finished. Use for reading-log requests and ISBN questions about an edition.
---

# Log a book

Work from the repository root. For a lookup or comparison alone, answer without changing the log.

1. For a new ISBN, run `node scripts/lookup-book.mjs '<ISBN>'`. The script validates the check digit, prints the canonical ISBN-13, and queries Open Library. Spaces and hyphens are fine. If two identifiers normalize to the same value, they refer to one edition. Never guess a correction for a bad check digit.
2. Check `data/books.json` for the canonical ISBN. Update an existing entry in place when finishing a book. For an unambiguous title already on the list, no network lookup is needed. Leave existing completion months intact unless the user requests a change.
3. For additions, verify the edition against an exact ISBN match. If the catalogue is unavailable, incomplete or inconsistent, check the publisher, Google Books or another library record by ISBN. Avoid mixing data from different formats, translations or revisions. Omit unverified optional fields. Resolve ambiguous identities with the user before adding.
4. Save one object per ISBN in `data/books.json`. Use strings for `isbn` (13 digits), `title`, and `author`. Include `published` (this edition's numeric year), `publisher`, `format` (e.g. Paperback), `edition` (e.g. 2nd edition), and `firstPublished` (original work's numeric year) when verified. The reading month is independent of these years.
5. For a new book, including a bare ISBN or “add this ISBN”, default to **Reading now** (`finished` set to `null`). Only record a completion month when the user gives one or says they finished the book. If they finished it without specifying a month, use the current local month. Store months as `YYYY-MM`. Put new entries first.
6. For a new cover, use the lookup's `coverUrl` or find an edition-matched image from the publisher or a book catalogue. Inspect the downloaded image and skip placeholders. Save it as `public/books/<isbn>.<jpg|png|webp>` and set `cover` to the corresponding `/books/...` path. Omit the field if unavailable. Keep lookup-only fields and remote URLs out of the JSON.
7. Run `node --test test/books.test.mjs` and review the changed record and cover. If committing, include only the intended data and cover changes.
