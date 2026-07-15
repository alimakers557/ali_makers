"use client";

import { useRef, useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import {
  createProduct,
  updateProduct,
  uploadImages,
  addProductImages,
  deleteProductImage,
} from "@/lib/queries";
import { useCategories } from "@/hooks/useCatalog";

const emptyForm = {
  categoryId: "",
  name: "",
  price: "",
  oldPrice: "",
  badge: "",
  description: "",
};

const badges = ["", "New", "Best Seller", "Sale", "Pro", "Bundle", "Custom", "Team Kit"];

export default function ProductForm({ product, onSuccess }) {
  const isEdit = !!product;
  const supabase = createClient();
  const queryClient = useQueryClient();
  const { data: categories } = useCategories();
  const [form, setForm] = useState(
    isEdit
      ? {
          categoryId: product.categoryId || "",
          name: product.name || "",
          price: String(product.price ?? ""),
          oldPrice: product.oldPrice != null ? String(product.oldPrice) : "",
          badge: product.badge || "",
          description: product.description || "",
        }
      : emptyForm
  );
  const [existingImages, setExistingImages] = useState(product?.imageObjects || []);
  const [removedImages, setRemovedImages] = useState([]);
  const [files, setFiles] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const mutation = useMutation({
    mutationFn: async () => {
      if (!form.categoryId) throw new Error("Please select a category — it's required.");
      if (!form.name.trim()) throw new Error("Product name is required.");
      if (form.price.trim() && Number(form.price) < 0) throw new Error("Price can't be negative.");
      if (!isEdit && !files.length) throw new Error("Please add at least one product picture.");
      if (isEdit && existingImages.length === 0 && files.length === 0) {
        throw new Error("A product needs at least one picture.");
      }

      const hasPrice = form.price.trim() !== "";
      const payload = {
        categoryId: form.categoryId,
        name: form.name.trim(),
        description: form.description.trim(),
        price: hasPrice ? Number(form.price) : null,
        oldPrice: hasPrice && form.oldPrice ? Number(form.oldPrice) : null,
        badge: form.badge || null,
      };

      if (isEdit) {
        const updated = await updateProduct(supabase, product.id, payload);
        for (const img of removedImages) {
          await deleteProductImage(supabase, img);
        }
        if (files.length) {
          const urls = await uploadImages(supabase, files, "products");
          await addProductImages(supabase, product.id, urls, existingImages.length);
        }
        return updated;
      }

      const imageUrls = await uploadImages(supabase, files, "products");
      return createProduct(supabase, { ...payload, imageUrls });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
      queryClient.invalidateQueries({ queryKey: ["featuredProducts"] });
      queryClient.invalidateQueries({ queryKey: ["categoryCounts"] });
      const cat = categories?.find((c) => c.id === form.categoryId);
      if (cat) queryClient.invalidateQueries({ queryKey: ["products", cat.slug] });
      if (product) queryClient.invalidateQueries({ queryKey: ["product", product.id] });
      if (!isEdit) {
        setForm(emptyForm);
        setFiles([]);
        setPreviews([]);
      }
      setRemovedImages([]);
      setError("");
      onSuccess?.();
    },
    onError: (err) => setError(err.message || "Something went wrong."),
  });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const onFilesChange = (e) => {
    const list = Array.from(e.target.files || []);
    if (!list.length) return;
    setFiles((prev) => [...prev, ...list]);
    setPreviews((prev) => [...prev, ...list.map((f) => URL.createObjectURL(f))]);
    e.target.value = "";
  };

  const removeNewFile = (index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviews((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (img) => {
    setExistingImages((prev) => prev.filter((i) => i.id !== img.id));
    setRemovedImages((prev) => [...prev, img]);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate();
      }}
    >
      <p className="text-xs text-muted">Category is required. You can add more than one picture.</p>

      {error && <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>}

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            value={form.categoryId}
            onChange={update("categoryId")}
            required
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          >
            <option value="">Select a category…</option>
            {categories?.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          {!categories?.length && (
            <p className="mt-1 text-xs text-muted">Add a category first before adding products.</p>
          )}
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Name</label>
          <input
            value={form.name}
            onChange={update("name")}
            required
            placeholder="Product name"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium">Price (Rs)</label>
            <input
              value={form.price}
              onChange={update("price")}
              type="number"
              min="0"
              step="1"
              placeholder="Leave blank for quote"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium">Old price (optional)</label>
            <input
              value={form.oldPrice}
              onChange={update("oldPrice")}
              disabled={!form.price.trim()}
              type="number"
              min="0"
              step="1"
              placeholder="3999"
              className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch disabled:opacity-50"
            />
          </div>
        </div>
        <p className="-mt-2 text-xs text-muted">
          Leave price blank to show a &quot;Get a quotation&quot; button instead of Add to cart.
        </p>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Badge</label>
          <select
            value={form.badge}
            onChange={update("badge")}
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          >
            {badges.map((b) => (
              <option key={b} value={b}>{b || "None"}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Description</label>
          <textarea
            value={form.description}
            onChange={update("description")}
            rows={3}
            placeholder="Short description…"
            className="w-full resize-none rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-sm font-medium">Pictures</label>
          <p className="mb-2 text-xs text-muted">
            Click the + tile to add photos — you can select multiple at once.
          </p>

          <div className="flex flex-wrap gap-2">
            {existingImages.map((img) => (
              <div key={img.id} className="group relative h-16 w-16 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.url} alt="" className="h-16 w-16 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => removeExistingImage(img)}
                  aria-label="Remove image"
                  className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-white shadow"
                >
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ))}

            {previews.map((src, i) => (
              <div key={i} className="relative h-16 w-16 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="Preview" className="h-16 w-16 rounded-lg object-cover" />
                <button
                  type="button"
                  onClick={() => removeNewFile(i)}
                  aria-label="Remove new image"
                  className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-red-500 text-white shadow"
                >
                  <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="3">
                    <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                  </svg>
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="grid h-16 w-16 shrink-0 place-items-center rounded-lg border-2 border-dashed border-border text-muted transition-colors hover:border-pitch hover:text-pitch"
              aria-label="Add pictures"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 5v14M5 12h14" strokeLinecap="round" />
              </svg>
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={onFilesChange}
            className="hidden"
          />
          {!isEdit && existingImages.length === 0 && files.length === 0 && (
            <p className="mt-2 text-xs text-muted">At least one picture is required.</p>
          )}
        </div>
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark disabled:opacity-60"
      >
        {mutation.isPending ? (isEdit ? "Saving…" : "Adding…") : isEdit ? "Save changes" : "Add product"}
      </button>
    </form>
  );
}
