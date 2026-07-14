"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import ProductsTable from "@/components/admin/ProductsTable";
import ProductForm from "@/components/admin/ProductForm";
import { useCategories } from "@/hooks/useCatalog";

export default function ProductsTab() {
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const { data: categories } = useCategories();
  const hasCategories = (categories?.length ?? 0) > 0;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Store management</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Products</h1>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          disabled={!hasCategories}
          title={!hasCategories ? "Add a category first" : undefined}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-pitch px-5 text-sm font-semibold text-ink transition-colors hover:bg-pitch-dark disabled:cursor-not-allowed disabled:opacity-50"
        >
          + Add product
        </button>
      </div>
      {!hasCategories && (
        <p className="mt-2 text-sm text-muted">Add a category before you can add products.</p>
      )}

      <div className="mt-8">
        <ProductsTable onEdit={setEditing} />
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add product" maxWidth="max-w-xl">
        <ProductForm onSuccess={() => setAddOpen(false)} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit product" maxWidth="max-w-xl">
        {editing && <ProductForm product={editing} onSuccess={() => setEditing(null)} />}
      </Modal>
    </div>
  );
}
