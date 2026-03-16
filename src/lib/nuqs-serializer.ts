/**
 * Shared nuqs serializer for building list URLs.
 * Uses nuqs/server parsers to avoid client/server module conflicts.
 */
import {
  createSerializer,
  parseAsBoolean,
  parseAsString,
} from "nuqs/server";

const listUrlParsers = {
  q: parseAsString.withDefault(""),
  organizer: parseAsBoolean.withDefault(false),
  organizer_ai: parseAsBoolean.withDefault(false),
  organizer_plagiarism: parseAsBoolean.withDefault(false),
  organizer_all_high: parseAsBoolean.withDefault(false),
};

const serializeListUrl = createSerializer(listUrlParsers, {
  clearOnDefault: true,
});

export interface ListUrlState {
  q?: string;
  organizer?: boolean;
  organizer_ai?: boolean;
  organizer_plagiarism?: boolean;
  organizer_all_high?: boolean;
}

export function serializeListUrlState(state: ListUrlState): string {
  const qs = serializeListUrl(state);
  return qs ? `/${qs}` : "/";
}
