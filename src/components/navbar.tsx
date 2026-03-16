"use client";

import Image from "next/image";
import Link from "next/link";
import { useQueryState } from "nuqs";
import { OrganizerToggle } from "@/components/organizer-toggle";
import { assetPath } from "@/lib/constants";
import {
  organizerAiParser,
  organizerAllHighParser,
  organizerParser,
  organizerPlagiarismParser,
  searchParser,
} from "@/lib/nuqs-parsers";
import { serializeListUrlState } from "@/lib/nuqs-serializer";

const CTI_LOGO_PATH = assetPath("/logos/cti-meeting-technology.png");
const RZ_LOGO_PATH = assetPath("/logos/rz_logo_hd_logo_only.png");
const RZ_URL = "https://reviewerzero.ai/";

export function Navbar() {
  const [query] = useQueryState("q", searchParser);
  const [organizer] = useQueryState("organizer", organizerParser);
  const [organizerAi] = useQueryState("organizer_ai", organizerAiParser);
  const [organizerPlagiarism] = useQueryState(
    "organizer_plagiarism",
    organizerPlagiarismParser
  );
  const [organizerAllHigh] = useQueryState(
    "organizer_all_high",
    organizerAllHighParser
  );

  const homeHref = serializeListUrlState({
    q: query || undefined,
    organizer: organizer || undefined,
    organizer_ai: organizerAi || undefined,
    organizer_plagiarism: organizerPlagiarism || undefined,
    organizer_all_high: organizerAllHigh || undefined,
  });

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
          href={homeHref}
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
          <OrganizerToggle />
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
