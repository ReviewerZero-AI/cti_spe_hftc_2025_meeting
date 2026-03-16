/**
 * Shared logic for building list/return URLs with nuqs state.
 */

import type { ListUrlState } from "@/lib/nuqs-serializer";
import { serializeListUrlState } from "@/lib/nuqs-serializer";

export interface OrganizerParams {
  organizer: boolean;
  organizerAi: boolean;
  organizerPlagiarism: boolean;
  organizerAllHigh: boolean;
}

export interface ReturnToParams {
  q?: string;
}

export function buildReturnToValue(params: ReturnToParams): string {
  return serializeListUrlState({
    q: params.q,
  });
}

export function buildListUrl(
  params: ReturnToParams & OrganizerParams
): string {
  const state: ListUrlState = {
    q: params.q,
  };
  if (params.organizer) state.organizer = true;
  if (params.organizerAi) state.organizer_ai = true;
  if (params.organizerPlagiarism) state.organizer_plagiarism = true;
  if (params.organizerAllHigh) state.organizer_all_high = true;
  return serializeListUrlState(state);
}

/** Only allow relative paths starting with / to prevent open redirect. */
export function safeReturnHref(returnTo: string | undefined | null): string {
  if (!returnTo?.startsWith("/") || returnTo.startsWith("//")) return "/";
  return returnTo;
}

export function mergeReturnHref(
  returnTo: string | undefined | null,
  organizerParams: OrganizerParams
): string {
  const base = safeReturnHref(returnTo);
  if (base === "/") return buildListUrl({ ...organizerParams });

  const [, query] = base.split("?");
  const params = new URLSearchParams(query ?? "");

  const q = params.get("q") ?? "";
  return buildListUrl({
    q: q || undefined,
    ...organizerParams,
  });
}
