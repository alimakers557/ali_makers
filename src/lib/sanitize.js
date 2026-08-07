import sanitizeHtml from "sanitize-html";

// Blog content is authored in the admin WYSIWYG and stored as HTML. Because
// table RLS is disabled project-wide, we sanitize on render as defence against
// stored XSS — no <script>, no event handlers, no javascript: URLs.
export function sanitizeBlogHtml(html) {
  if (!html) return "";
  try {
    return runSanitize(html);
  } catch {
    // Never let a sanitiser hiccup take down the whole post page.
    return "";
  }
}

function runSanitize(html) {
  return sanitizeHtml(html, {
    allowedTags: [
      "p", "br", "hr",
      "h1", "h2", "h3", "h4",
      "strong", "b", "em", "i", "u", "s",
      "ul", "ol", "li",
      "blockquote", "code", "pre",
      "a", "img",
      "span",
    ],
    allowedAttributes: {
      a: ["href", "target", "rel"],
      img: ["src", "alt", "title", "width", "height"],
      span: ["class"],
    },
    allowedSchemes: ["https", "http", "mailto"],
    allowedSchemesByTag: { img: ["https", "http"] },
    transformTags: {
      // force safe external-link behaviour
      a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer nofollow", target: "_blank" }),
    },
  });
}
