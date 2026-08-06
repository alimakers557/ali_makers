"use client";

import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { createPost, updatePost, uploadBlogImage } from "@/lib/blog";
import { slugify } from "@/lib/slug";
import RichTextEditor from "@/components/admin/RichTextEditor";

const empty = { title: "", slug: "", excerpt: "", content: "", published: false };

export default function BlogForm({ post, onSuccess }) {
  const isEdit = !!post;
  const supabase = createClient();
  const queryClient = useQueryClient();

  const [form, setForm] = useState(
    isEdit
      ? {
          title: post.title || "",
          slug: post.slug || "",
          excerpt: post.excerpt || "",
          content: post.content || "",
          published: !!post.published,
        }
      : empty
  );
  const [slugTouched, setSlugTouched] = useState(isEdit);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(post?.coverImage || null);
  const [error, setError] = useState("");

  const setField = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const onTitle = (e) => {
    const title = e.target.value;
    setForm((f) => ({ ...f, title, slug: slugTouched ? f.slug : slugify(title) }));
  };

  const onFile = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  const mutation = useMutation({
    mutationFn: async () => {
      if (!form.title.trim()) throw new Error("Title is required.");
      if (!form.slug.trim()) throw new Error("Slug is required.");
      if (!isEdit && !file) throw new Error("A cover image is required.");
      if (isEdit && !preview) throw new Error("A cover image is required.");

      const coverImageUrl = file ? await uploadBlogImage(supabase, file, "covers") : null;
      const payload = {
        slug: slugify(form.slug),
        title: form.title.trim(),
        excerpt: form.excerpt.trim(),
        content: form.content,
        coverImageUrl,
        published: form.published,
      };

      return isEdit
        ? updatePost(supabase, post.id, { ...payload, wasPublished: post.published })
        : createPost(supabase, payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogPosts"] });
      setError("");
      onSuccess?.();
    },
    onError: (err) => setError(err.message || "Something went wrong."),
  });

  const input = "w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate();
      }}
    >
      {error && <p className="mb-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>}

      <div className="space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Title</label>
          <input value={form.title} onChange={onTitle} required placeholder="Post title" className={input} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Slug (URL)</label>
          <input
            value={form.slug}
            onChange={(e) => { setSlugTouched(true); setField("slug", e.target.value); }}
            required
            placeholder="how-to-pick-gk-gloves"
            className={input}
          />
          {form.slug && <p className="mt-1 text-xs text-muted">/blog/{slugify(form.slug)}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Excerpt <span className="text-muted">(short summary — shown on cards &amp; in search)</span>
          </label>
          <textarea value={form.excerpt} onChange={(e) => setField("excerpt", e.target.value)} rows={2} placeholder="One or two lines…" className={`${input} resize-none`} />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Cover image <span className="text-red-500">*</span>
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={onFile}
            required={!isEdit && !preview}
            className={`${input} file:mr-3 file:rounded-full file:border-0 file:bg-pitch file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink`}
          />
          {preview && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={preview} alt="Cover preview" className="mt-3 h-32 w-full max-w-xs rounded-xl object-cover" />
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Content</label>
          <RichTextEditor value={form.content} onChange={(html) => setField("content", html)} />
        </div>

        <label className="flex items-center gap-3 rounded-xl border border-border bg-surface px-4 py-3">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setField("published", e.target.checked)}
            className="h-4 w-4 accent-pitch"
          />
          <span className="text-sm">
            <span className="font-medium">Publish now</span>
            <span className="ml-2 text-muted">(leave unchecked to save as a draft)</span>
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark disabled:opacity-60"
      >
        {mutation.isPending ? "Saving…" : isEdit ? "Save changes" : form.published ? "Publish post" : "Save draft"}
      </button>
    </form>
  );
}
