const RZ_URL = "https://reviewerzero.ai/";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      className="border-t border-zinc-300/40 bg-zinc-100/80 dark:border-zinc-700/40 dark:bg-zinc-900/80"
      role="contentinfo"
    >
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            &copy; {currentYear} CTI Meeting Technology. All rights reserved.
          </p>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            Review insights powered by{" "}
            <a
              href={RZ_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-zinc-800 transition-colors hover:text-zinc-600 dark:text-zinc-200 dark:hover:text-zinc-400"
            >
              ReviewerZero AI
            </a>
            &mdash;AI-assisted manuscript review: summaries, structured feedback, and integrity checks.
          </p>
        </div>
      </div>
    </footer>
  );
}
