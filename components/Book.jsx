import { useEffect, useRef } from "react";

function Cover({ book, large = false }) {
  const size = large
    ? "h-[min(42dvh,360px)] md:h-[min(68dvh,460px)]"
    : "h-[78px] max-w-[52px]";
  return book.cover ? (
    <img
      src={book.cover}
      alt=""
      className={`${size} mx-auto w-auto rounded-xs object-contain shadow-md`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`${size} mx-auto grid aspect-[2/3] place-items-center rounded-xs bg-sky-900 font-serif text-2xl text-white`}
    >
      {book.title[0]}
    </span>
  );
}

function edition(book) {
  return [book.published, book.edition, book.format]
    .filter(Boolean)
    .join(" · ");
}

export function BookRow({ book, onClick }) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onClick}
      className="group grid w-full cursor-pointer grid-cols-[52px_1fr_16px] items-center gap-x-3.5 py-2.5 text-left md:grid-cols-[52px_1fr_175px_16px] md:gap-x-[18px]"
    >
      <span className="row-span-2 motion-safe:transition-transform motion-safe:group-hover:-translate-y-0.5 md:row-span-1">
        <Cover book={book} />
      </span>
      <span className="self-end md:self-center">
        <span className="block font-semibold leading-snug tracking-tight group-hover:text-pink-700 md:text-lg dark:group-hover:text-pink-400">
          {book.title}
        </span>
        <span className="mt-0.5 block text-sm md:text-[15px] md:text-gray-600 md:dark:text-gray-400">
          {book.author}
        </span>
      </span>
      <span className="self-start text-[13px] text-gray-600 tabular-nums md:self-center md:text-[15px] md:text-inherit dark:text-gray-400 md:dark:text-inherit">
        {edition(book)}
        {book.publisher && book.publisher !== book.author && (
          <span className="mt-0.5 hidden text-sm text-gray-600 md:block dark:text-gray-400">
            {book.publisher}
          </span>
        )}
      </span>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        className="col-start-3 row-start-1 row-span-2 size-4 text-gray-400 group-hover:text-pink-600 md:col-start-4 md:row-span-1"
      >
        <path d="m9 5 7 7-7 7" />
      </svg>
    </button>
  );
}

export function BookDetails({ books, index, onChange }) {
  const dialog = useRef(null);
  const book = books[index];
  const move = (delta) =>
    onChange((index + delta + books.length) % books.length);
  const details = [
    book.finished
      ? [
          "Read in",
          new Date(book.finished + "-01T00:00:00Z").toLocaleString("en", {
            month: "long",
            year: "numeric",
            timeZone: "UTC",
          }),
        ]
      : ["Status", "Reading now"],
    ["First published", book.firstPublished],
    ["This edition", edition(book)],
    ["Publisher", book.publisher],
    [
      "ISBN",
      <a
        className="text-sky-800 hover:underline dark:text-sky-400"
        href={`https://openlibrary.org/isbn/${book.isbn}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        {book.isbn} ↗
      </a>,
    ],
  ];

  useEffect(() => {
    dialog.current.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="book-title"
      onClose={() => onChange(null)}
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") move(1);
        if (event.key === "ArrowLeft") move(-1);
      }}
      className="m-auto max-h-[94dvh] w-[min(480px,94vw)] overflow-y-auto overscroll-contain rounded-2xl bg-white text-inherit shadow-2xl backdrop:bg-gray-950/50 backdrop:backdrop-blur-xs md:w-[min(820px,94vw)] dark:bg-gray-900"
    >
      <div className="grid items-center gap-5 px-5 pt-8 pb-3 text-center sm:px-7 md:grid-cols-[43%_minmax(0,1fr)] md:gap-10 md:p-10 md:text-left">
        <button
          type="button"
          aria-label="Close"
          className="absolute top-2 right-2 grid size-10 cursor-pointer place-items-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
          onClick={() => dialog.current.close()}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            className="size-5"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M6 18 18 6" />
          </svg>
        </button>
        <Cover book={book} large />
        <div>
          <div aria-live="polite">
            <h2
              id="book-title"
              className="text-2xl leading-tight font-semibold tracking-tight text-balance md:text-3xl"
            >
              {book.title}
            </h2>
            <p className="mt-1 text-gray-600 md:mt-2 md:text-lg dark:text-gray-400">
              {book.author}
            </p>
            <dl className="mt-5 space-y-2 border-t pt-4 text-sm md:mt-7 md:space-y-3 md:pt-6 md:text-base dark:border-gray-700">
              {details
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4">
                    <dt className="shrink-0 text-gray-600 dark:text-gray-400">
                      {label}
                    </dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
            </dl>
          </div>
          {books.length > 1 && (
            <div className="mt-5 flex items-center justify-between border-t pt-2 text-sm text-gray-600 md:mt-6 md:pt-4 dark:border-gray-700 dark:text-gray-400">
              <button
                type="button"
                aria-label="Previous book"
                className="size-10 cursor-pointer text-xl hover:text-pink-600"
                onClick={() => move(-1)}
              >
                ←
              </button>
              {index + 1} of {books.length}
              <button
                type="button"
                aria-label="Next book"
                className="size-10 cursor-pointer text-xl hover:text-pink-600"
                onClick={() => move(1)}
              >
                →
              </button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}
