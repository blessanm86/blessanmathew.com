import Head from "next/head";
import { useEffect, useState } from "react";
import Layout from "Components/Layout";
import { BookRow, BookDetails } from "Components/Book";
import { groupBooks } from "Lib/books.mjs";
import books from "../data/books.json";
import { domainName } from "../config";

export function getStaticProps() {
  const { reading, years } = groupBooks(books);
  return {
    props: { reading, years, buildYear: String(new Date().getFullYear()) },
  };
}

function count(n) {
  return `${n} ${n === 1 ? "book" : "books"}`;
}

export default function Books({ reading, years, buildYear }) {
  const [currentYear, setCurrentYear] = useState(buildYear);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selected, setSelected] = useState(null);
  // The static page can outlive the year in which it was built.
  useEffect(() => setCurrentYear(String(new Date().getFullYear())), []);
  const year = selectedYear ?? currentYear;
  const options = Object.keys({ ...years, [currentYear]: true })
    .sort()
    .reverse();
  const groups = Object.entries(years[year] ?? {})
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([month, items]) => ({
      label: new Date(month + "-01T00:00:00Z").toLocaleString("en", {
        month: "long",
        timeZone: "UTC",
      }),
      items,
    }));
  const total = groups.reduce((sum, group) => sum + group.items.length, 0);
  if (reading.length && year === currentYear) {
    groups.unshift({ label: "Reading now", items: reading, active: true });
  }
  const visible = groups.flatMap((group) => group.items);

  return (
    <Layout>
      <Head>
        <title>Books · Blessan Mathew</title>
        <meta
          name="description"
          content="What I’m reading and the books I’ve finished, grouped by month."
        />
        <meta property="og:title" content="Books · Blessan Mathew" />
        <meta property="og:url" content={`${domainName}/books`} />
      </Head>
      <div className="text-gray-950 dark:text-gray-50">
        <div className="mb-5 flex items-center justify-between md:mb-6">
          <div className="md:flex md:items-baseline md:gap-4">
            <h1 className="text-[28px] md:text-[33px] leading-tight font-semibold tracking-tight">
              Books
            </h1>
            <p
              aria-live="polite"
              className="text-sm md:text-[15px] text-gray-500 dark:text-gray-400"
            >
              {count(total)} read
            </p>
          </div>
          <label className="relative">
            <span className="sr-only">Reading year</span>
            <select
              className="cursor-pointer appearance-none rounded-lg bg-gray-50 px-4 py-2 pr-10 font-medium tabular-nums hover:text-pink-700 dark:bg-gray-800 dark:hover:text-pink-400 disabled:cursor-default disabled:pr-4 disabled:text-inherit disabled:opacity-100"
              value={year}
              disabled={options.length === 1}
              onChange={(event) => {
                setSelected(null);
                setSelectedYear(event.target.value);
              }}
            >
              {options.map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            {options.length > 1 && (
              <svg
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            )}
          </label>
        </div>
        {!groups.length && <p>No books logged for {year} yet.</p>}
        {groups.map(({ label, items, active }) => (
          <section
            key={label}
            className="mb-4 md:mb-0 md:grid md:grid-cols-[19%_1fr] md:border-t md:dark:border-gray-700 md:py-2.5"
          >
            <h2 className="mb-1 flex items-center gap-2.5 text-base font-semibold tracking-tight after:h-px after:grow after:bg-gray-200 dark:after:bg-gray-700 md:mt-4 md:block md:text-[17px] md:after:hidden">
              {label}
              {!active && (
                <span className="text-sm font-normal tracking-normal text-gray-500 dark:text-gray-400 md:mt-0.5 md:block">
                  {count(items.length)}
                </span>
              )}
            </h2>
            <ul>
              {items.map((book) => (
                <li key={book.isbn}>
                  <BookRow
                    book={book}
                    onClick={() => setSelected(visible.indexOf(book))}
                  />
                </li>
              ))}
            </ul>
          </section>
        ))}
        {selected !== null && (
          <BookDetails
            books={visible}
            index={selected}
            onChange={setSelected}
          />
        )}
      </div>
    </Layout>
  );
}
