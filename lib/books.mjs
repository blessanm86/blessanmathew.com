function checkDigit(digits) {
  const total = [...digits].reduce(
    (sum, digit, i) => sum + Number(digit) * (i % 2 ? 3 : 1),
    0,
  );
  return (10 - (total % 10)) % 10;
}

export function normalizeISBN(value) {
  const isbn = value.replace(/[\s-]/g, "").toUpperCase();
  if (/^\d{9}[\dX]$/.test(isbn)) {
    const total = [...isbn].reduce(
      (sum, digit, i) => sum + (digit === "X" ? 10 : Number(digit)) * (10 - i),
      0,
    );
    if (total % 11 === 0) {
      const prefix = "978" + isbn.slice(0, 9);
      return prefix + checkDigit(prefix);
    }
  }
  if (
    /^97[89]\d{10}$/.test(isbn) &&
    checkDigit(isbn.slice(0, 12)) === Number(isbn[12])
  ) {
    return isbn;
  }
  throw new Error(`Invalid ISBN: ${value}`);
}

export function groupBooks(books) {
  const reading = [];
  const years = {};
  const seen = new Set();

  for (const book of books) {
    const { isbn, finished } = book;
    if (normalizeISBN(isbn) !== isbn || seen.has(isbn)) {
      throw new Error(`Expected a unique, unhyphenated ISBN-13: ${isbn}`);
    }
    seen.add(isbn);
    if (finished === null) {
      reading.push(book);
      continue;
    }
    if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(finished)) {
      throw new Error(`Expected YYYY-MM or null for ${isbn}`);
    }
    const [year] = finished.split("-");
    years[year] ??= {};
    years[year][finished] ??= [];
    years[year][finished].push(book);
  }

  return { reading, years };
}
