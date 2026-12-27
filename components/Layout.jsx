import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { useRouter } from "next/router";
import Link from "next/link";
import { headerLinks } from "../config";

export default ({ children }) => {
  const { pathname } = useRouter();
  const books = pathname === "/books";
  const Name = pathname === "/" ? "h1" : "div";
  const { systemTheme, theme, setTheme } = useTheme();
  const currentTheme = theme === "system" ? systemTheme : theme;
  const [mounted, setMounted] = useState(false);
  const nextTheme = currentTheme === "dark" ? "light" : "dark";

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="mx-auto px-4 sm:px-6 lg:px-8">
      <div
        className={`mx-auto py-6 lg:py-8 flex flex-col gap-6 ${books ? "max-w-[920px] lg:gap-[30px]" : "max-w-7xl lg:gap-12"}`}
      >
        <header className="relative flex flex-col items-start justify-between gap-5 border-b border-gray-200 pb-3 dark:border-gray-700 md:flex-row md:pb-7">
          <div className="font-medium">
            <Name className="text-[26px] md:text-[32px] leading-tight tracking-tight dark:text-white">
              <Link
                href="/"
                title="Home Page"
                className="hover:underline decoration-pink-700"
              >
                Blessan Mathew
              </Link>
            </Name>
            <p className="mt-0.5 text-[15px] md:text-[17px] text-sky-800 dark:text-sky-400">
              Senior Software Engineer | audibene
            </p>
            <ul role="list" className="mt-2 flex gap-3 dark:text-white">
              {headerLinks.map(({ key, href, title, children }) => (
                <li key={key}>
                  <a
                    href={href}
                    title={title}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block hover:text-pink-800 dark:hover:text-pink-400 [&_svg]:size-[21px]"
                  >
                    <span className="sr-only">{title}</span>
                    {children}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <nav
            aria-label="Main"
            className="flex items-center gap-6 font-medium md:mt-2 md:gap-7 dark:text-white"
          >
            {[
              ["/", "Articles"],
              ["/books", "Books"],
            ].map(([href, label]) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={
                    active
                      ? "text-pink-700 dark:text-pink-400 underline decoration-2 underline-offset-[10px]"
                      : "hover:text-pink-700 dark:hover:text-pink-400"
                  }
                >
                  {label}
                </Link>
              );
            })}
            {mounted && (
              <button
                aria-label={`Enable ${nextTheme} mode`}
                onClick={() => setTheme(nextTheme)}
                className="absolute top-1 right-0 cursor-pointer hover:text-pink-800 dark:hover:text-pink-400 md:static md:border-l md:pl-6 md:dark:border-gray-700"
              >
                {currentTheme === "dark" ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="size-6"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                )}
              </button>
            )}
          </nav>
        </header>
        <main className="flex flex-col gap-4 lg:gap-10">{children}</main>
      </div>
    </div>
  );
};
