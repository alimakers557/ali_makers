"use client";

import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { createCategory, updateCategory, uploadImage } from "@/lib/queries";
import { slugify } from "@/lib/slug";

const emptyForm = { name: "", tagline: "", description: "", accent: "#22c55e" };

export default function CategoryForm({ category, onSuccess }) {
  const isEdit = !!category;
  const supabase = createClient();
  const queryClient = useQueryClient();
  const [form, setForm] = useState(
    isEdit
      ? {
          name: category.name || "",
          tagline: category.tagline || "",
          description: category.description || "",
          accent: category.accent || "#22c55e",
        }
      : emptyForm
  );
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(category?.image || null);
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: async () => {
      if (!form.name.trim()) throw new Error("Category name is required.");
      if (!isEdit && !file) throw new Error("Please choose a category image.");

      const imageUrl = file ? await uploadImage(supabase, file, "categories") : null;

      if (isEdit) {
        return updateCategory(supabase, category.id, {
          slug: slugify(form.name),
          name: form.name.trim(),
          tagline: form.tagline.trim(),
          description: form.description.trim(),
          imageUrl,
          accent: form.accent,
        });
      }

      return createCategory(supabase, {
        slug: slugify(form.name),
        name: form.name.trim(),
        tagline: form.tagline.trim(),
        description: form.description.trim(),
        imageUrl,
        accent: form.accent,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["categoryCounts"] });
      if (category) queryClient.invalidateQueries({ queryKey: ["category", category.slug] });
      if (!isEdit) {
        setForm(emptyForm);
        setFile(null);
        setPreview(null);
      }
      setError("");
      onSuccess?.();
    },
    onError: (err) => setError(err.message || "Something went wrong."),
  });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const onFileChange = (e) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setPreview(URL.createObjectURL(f));
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate();
      }}
    >
      <p className="text-xs text-muted">Categories need exactly one cover picture.</p>

      {error && <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>}

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Name</label>
          <input
            value={form.name}
            onChange={update("name")}
            required
            placeholder="e.g. Training Bibs"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
          {form.name && (
            <p className="mt-1 text-xs text-muted">Slug: /products/{slugify(form.name)}</p>
          )}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Tagline</label>
          <input
            value={form.tagline}
            onChange={update("tagline")}
            placeholder="Short tagline"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Description</label>
          <textarea
            value={form.description}
            onChange={update("description")}
            rows={3}
            placeholder="Short category description…"
            className="w-full resize-none rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Cover image {isEdit && <span className="text-muted">(optional — leave blank to keep current)</span>}
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={onFileChange}
            required={!isEdit}
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none file:mr-3 file:rounded-full file:border-0 file:bg-pitch file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-ink"
          />
          {preview && (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img src={preview} alt="Preview" className="mt-3 h-32 w-32 rounded-xl object-cover" />
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark disabled:opacity-60"
      >
        {mutation.isPending ? (isEdit ? "Saving…" : "Adding…") : isEdit ? "Save changes" : "Add category"}
      </button>
    </form>
  );
}
