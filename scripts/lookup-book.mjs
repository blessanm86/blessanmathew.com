import { normalizeISBN } from "../lib/books.mjs";

async function lookup(isbn) {
  const key = "ISBN:" + isbn;
  const url =
    "https://openlibrary.org/api/books?bibkeys=" +
    key +
    "&format=json&jscmd=details";
  const response = await fetch(url, {
    headers: {
      "User-Agent": "BlessanMathewBooks/1.0 (https://blessanmathew.com)",
    },
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`Open Library returned ${response.status}`);
  const book = (await response.json())[key]?.details;
  if (!book) throw new Error("No edition found in Open Library");

  const ids = [...(book.isbn_13 ?? []), ...(book.isbn_10 ?? [])];
  if (!ids.some((id) => normalizeISBN(id) === isbn)) {
    throw new Error("Catalogue returned a different ISBN");
  }
  const year = book.publish_date?.match(/\b\d{4}\b/)?.[0];
  const cover = book.covers?.find((id) => Number.isInteger(id) && id > 0);
  return {
    isbn,
    title: book.title,
    author: book.authors?.map((a) => a.name).join(", "),
    published: year ? Number(year) : undefined,
    format: book.physical_format,
    edition: book.edition_name,
    publisher: book.publishers?.join(", "),
    coverUrl: cover
      ? `https://covers.openlibrary.org/b/id/${cover}-L.jpg?default=false`
      : undefined,
  };
}

try {
  if (process.argv.length !== 3)
    throw new Error("Usage: node scripts/lookup-book.mjs <ISBN>");
  const isbn = normalizeISBN(process.argv[2]);
  console.error(`ISBN-13: ${isbn}`);
  console.log(JSON.stringify(await lookup(isbn), null, 2));
} catch (error) {
  console.error(error.message, error.cause?.message ?? "");
  process.exitCode = 1;
}
