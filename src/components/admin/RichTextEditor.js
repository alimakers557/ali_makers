"use client";

import { useRef, useState } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import { marked } from "marked";
import { createClient } from "@/utils/supabase/client";
import { uploadBlogImage } from "@/lib/blog";

function Btn({ onClick, active, disabled, title, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`grid h-8 min-w-8 place-items-center rounded-md px-2 text-sm font-medium transition-colors ${
        active ? "bg-pitch text-ink" : "text-muted hover:bg-surface-2 hover:text-foreground"
      } disabled:opacity-40`}
    >
      {children}
    </button>
  );
}

// Heuristic: does this text look like HTML markup (vs. Markdown / plain text)?
function looksLikeHtml(text) {
  return /<([a-z][a-z0-9]*)\b[^>]*>/i.test(text);
}

// Turn pasted HTML or Markdown source into HTML that Tiptap can parse into
// proper formatted content. Full HTML documents are fine — the editor extracts
// the real content and ignores <head>/<style>/<script>.
function sourceToHtml(text, fmt) {
  const useHtml = fmt === "html" || (fmt === "auto" && looksLikeHtml(text));
  return useHtml ? text : marked.parse(text, { async: false });
}

// WYSIWYG editor. `value` is HTML; `onChange(html)` fires on edits.
export default function RichTextEditor({ value, onChange }) {
  const supabase = createClient();
  const fileRef = useRef(null);

  const [importOpen, setImportOpen] = useState(false);
  const [importText, setImportText] = useState("");
  const [importFmt, setImportFmt] = useState("auto"); // auto | html | markdown

  const editor = useEditor({
    immediatelyRender: false, // avoids SSR hydration mismatch in Next
    extensions: [
      StarterKit.configure({ heading: { levels: [2, 3, 4] } }),
      Link.configure({ openOnClick: false, autolink: true }),
      Image.configure({ inline: false }),
    ],
    content: value || "",
    editorProps: {
      attributes: {
        class: "prose-editor min-h-[280px] w-full rounded-b-xl bg-surface px-4 py-3 text-sm outline-none",
      },
    },
    onUpdate: ({ editor }) => onChange(editor.getHTML()),
  });

  if (!editor) return null;

  const addLink = () => {
    const url = window.prompt("Link URL");
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const onPickImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    try {
      const url = await uploadBlogImage(supabase, file, "inline");
      editor.chain().focus().setImage({ src: url, alt: file.name }).run();
    } catch (err) {
      window.alert("Image upload failed: " + (err.message || "unknown error"));
    }
  };

  const runImport = (mode) => {
    const text = importText.trim();
    if (!text) return;
    let html;
    try {
      html = sourceToHtml(text, importFmt);
    } catch (err) {
      window.alert("Couldn't convert that content: " + (err.message || "unknown error"));
      return;
    }
    if (mode === "replace") {
      editor.commands.setContent(html, { emitUpdate: true });
    } else {
      editor.chain().focus().insertContent(html).run();
    }
    onChange(editor.getHTML());
    setImportText("");
    setImportOpen(false);
  };

  return (
    <div className="rounded-xl border border-border">
      {/* toolbar */}
      <div className="flex flex-wrap items-center gap-1 rounded-t-xl border-b border-border bg-surface-2 p-1.5">
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} active={editor.isActive("heading", { level: 2 })} title="Heading">H2</Btn>
        <Btn onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} active={editor.isActive("heading", { level: 3 })} title="Subheading">H3</Btn>
        <span className="mx-1 h-5 w-px bg-border" />
        <Btn onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")} title="Bold"><b>B</b></Btn>
        <Btn onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")} title="Italic"><i>I</i></Btn>
        <Btn onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")} title="Strikethrough"><s>S</s></Btn>
        <span className="mx-1 h-5 w-px bg-border" />
        <Btn onClick={() => editor.chain().focus().toggleBulletList().run()} active={editor.isActive("bulletList")} title="Bullet list">• List</Btn>
        <Btn onClick={() => editor.chain().focus().toggleOrderedList().run()} active={editor.isActive("orderedList")} title="Numbered list">1. List</Btn>
        <Btn onClick={() => editor.chain().focus().toggleBlockquote().run()} active={editor.isActive("blockquote")} title="Quote">&ldquo;&rdquo;</Btn>
        <span className="mx-1 h-5 w-px bg-border" />
        <Btn onClick={addLink} active={editor.isActive("link")} title="Link">Link</Btn>
        <Btn onClick={() => fileRef.current?.click()} title="Insert image">Image</Btn>
        <span className="mx-1 h-5 w-px bg-border" />
        <Btn onClick={() => setImportOpen((v) => !v)} active={importOpen} title="Paste raw HTML or Markdown and convert it">Import HTML/MD</Btn>
      </div>

      {/* import panel */}
      {importOpen && (
        <div className="border-b border-border bg-surface-2 p-3">
          <div className="mb-2 flex items-center justify-between gap-2">
            <p className="text-xs text-muted">
              Paste raw HTML or Markdown below and convert it into formatted content.
            </p>
            <select
              value={importFmt}
              onChange={(e) => setImportFmt(e.target.value)}
              className="rounded-md border border-border bg-surface px-2 py-1 text-xs outline-none"
            >
              <option value="auto">Auto-detect</option>
              <option value="html">HTML</option>
              <option value="markdown">Markdown</option>
            </select>
          </div>
          <textarea
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
            rows={8}
            placeholder={"<h2>My heading</h2>\n<p>Some text…</p>\n\n— or —\n\n## My heading\nSome **markdown** text…"}
            className="w-full rounded-lg border border-border bg-surface px-3 py-2 font-mono text-xs outline-none focus:border-pitch"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => runImport("replace")}
              className="inline-flex h-9 items-center rounded-full bg-pitch px-4 text-sm font-semibold text-ink disabled:opacity-50"
              disabled={!importText.trim()}
            >
              Replace content
            </button>
            <button
              type="button"
              onClick={() => runImport("insert")}
              className="inline-flex h-9 items-center rounded-full border border-border px-4 text-sm font-medium hover:border-pitch disabled:opacity-50"
              disabled={!importText.trim()}
            >
              Insert at cursor
            </button>
            <button
              type="button"
              onClick={() => { setImportText(""); setImportOpen(false); }}
              className="inline-flex h-9 items-center rounded-full px-4 text-sm text-muted hover:text-foreground"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <EditorContent editor={editor} />
      <input ref={fileRef} type="file" accept="image/*" onChange={onPickImage} className="hidden" />
    </div>
  );
}
