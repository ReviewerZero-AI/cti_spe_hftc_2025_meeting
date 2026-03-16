import Image from "next/image";
import Link from "next/link";
import { assetPath } from "@/lib/constants";

const CTI_LOGO_PATH = assetPath("/logos/cti-meeting-technology.png");
const RZ_LOGO_PATH = assetPath("/logos/rz_logo_hd_logo_only.png");
const RZ_URL = "https://reviewerzero.ai/";

export function NavbarFallback() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-zinc-300/40 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/80 dark:border-zinc-700/40 dark:bg-zinc-950/95 dark:supports-backdrop-filter:dark:bg-zinc-950/80"
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6"
        aria-label="Main navigation"
      >
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 rounded focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
          aria-label="CTI Meeting Technology - Home"
        >
          <Image
            src={CTI_LOGO_PATH}
            alt="CTI Meeting Technology"
            width={140}
            height={40}
            className="h-8 w-auto object-contain dark:invert-0"
            priority
          />
        </Link>
        <div className="flex flex-1 justify-center">
          <span
            className="inline-flex items-center gap-3 rounded-full bg-zinc-200 px-4 py-2.5 font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300"
            aria-hidden
          >
            <span className="flex h-7 w-12 shrink-0 items-center rounded-full bg-zinc-400/50 p-1 dark:bg-zinc-500/50">
              <span className="block h-5 w-5 shrink-0 rounded-full bg-white shadow-md translate-x-0.5" />
            </span>
            <span className="text-sm font-semibold">Organizer mode</span>
          </span>
        </div>
        <a
          href={RZ_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex shrink-0 items-center gap-2 rounded focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2"
          aria-label="ReviewerZero AI - Opens in new window"
        >
          <Image
            src={RZ_LOGO_PATH}
            alt="ReviewerZero AI"
            width={180}
            height={60}
            className="h-11 w-auto object-contain"
            priority
          />
        </a>
      </nav>
    </header>
  );
}
