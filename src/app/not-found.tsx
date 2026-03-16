import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-zinc-50 px-4 dark:bg-black">
      <h1 className="font-heading text-2xl font-semibold text-zinc-900 dark:text-zinc-100">
        Manuscript not found
      </h1>
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        The manuscript you requested does not exist or the link may be incorrect.
      </p>
      <Link
        href="/"
        className="rounded-md bg-zinc-800 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-zinc-200 dark:text-zinc-900 dark:hover:bg-zinc-300"
      >
        Back to manuscripts
      </Link>
    </div>
  );
}
