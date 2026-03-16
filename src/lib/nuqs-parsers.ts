/**
 * Central nuqs parser configuration. All URL state is defined here.
 */
import { parseAsBoolean, parseAsString } from "nuqs";

export const searchParser = parseAsString.withDefault("");
export const returnToParser = parseAsString.withDefault("");

export const organizerParser = parseAsBoolean.withDefault(false);
export const organizerAiParser = parseAsBoolean.withDefault(false);
export const organizerPlagiarismParser = parseAsBoolean.withDefault(false);
export const organizerAllHighParser = parseAsBoolean.withDefault(false);
