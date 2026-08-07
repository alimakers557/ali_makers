// Blog content is authored in the admin WYSIWYG and stored as HTML. Because
// table RLS is disabled project-wide, we sanitize on render as defence against
// stored XSS — no <script>, no event handlers, no javascript: URLs.
//
// IMPORTANT: sanitize-html is loaded LAZILY (dynamic import) rather than at the
// top of the module. A static import made the whole blog-post route fail to
// load in Vercel's serverless runtime — an uncatchable module-eval 500 that no
// error boundary or try/catch around render could stop. Loading it on demand
// means a load failure degrades to a conservative fallback instead of a crash.

const OPTIONS = {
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
};

let sanitizerPromise;
function loadSanitizer() {
  if (!sanitizerPromise) {
    sanitizerPromise = import("sanitize-html").then((m) => m.default || m);
  }
  return sanitizerPromise;
}

// Dependency-free denylist strip, used only if sanitize-html can't be loaded.
// Removes the dangerous constructs even without the full allowlist parser.
function fallbackStrip(html) {
  return String(html)
    .replace(/<\s*(script|style|iframe|object|embed|form|link|meta)[\s\S]*?<\s*\/\s*\1\s*>/gi, "")
    .replace(/<\s*(script|style|iframe|object|embed|form|link|meta)[^>]*>/gi, "")
    .replace(/<!DOCTYPE[^>]*>/gi, "")
    .replace(/<\/?(html|head|body)[^>]*>/gi, "")
    .replace(/\son\w+\s*=\s*"[^"]*"/gi, "")
    .replace(/\son\w+\s*=\s*'[^']*'/gi, "")
    .replace(/\son\w+\s*=\s*[^\s>]+/gi, "")
    .replace(/(href|src)\s*=\s*("|')\s*javascript:[^"']*\2/gi, '$1="#"');
}

export async function sanitizeBlogHtml(html) {
  if (!html) return "";
  try {
    const sanitizeHtml = await loadSanitizer();
    return sanitizeHtml(html, {
      ...OPTIONS,
      transformTags: {
        // force safe external-link behaviour
        a: sanitizeHtml.simpleTransform("a", { rel: "noopener noreferrer nofollow", target: "_blank" }),
      },
    });
  } catch {
    // sanitize-html couldn't load or threw — never take the page down over it.
    return fallbackStrip(html);
  }
}
