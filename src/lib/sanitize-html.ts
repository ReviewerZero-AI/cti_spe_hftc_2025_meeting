import DOMPurify from "isomorphic-dompurify";

/**
 * Sanitizes HTML for safe rendering.
 */
export function sanitizeAbstractHtml(html: string): string {
  return DOMPurify.sanitize(html, {
    USE_PROFILES: { html: true },
    ALLOWED_TAGS: [
      "b", "strong", "i", "em", "u", "br", "p", "ul", "ol", "li",
      "span", "sub", "sup", "h2", "h3", "h4", "mark", "a",
    ],
    ALLOWED_ATTR: ["class", "title", "href", "target", "rel", "data-source-url"],
  });
}
