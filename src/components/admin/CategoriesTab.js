"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import CategoriesTable from "@/components/admin/CategoriesTable";
import CategoryForm from "@/components/admin/CategoryForm";

export default function CategoriesTab() {
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Store management</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Categories</h1>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-pitch px-5 text-sm font-semibold text-ink transition-colors hover:bg-pitch-dark"
        >
          + Add category
        </button>
      </div>

      <div className="mt-8">
        <CategoriesTable onEdit={setEditing} />
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="Add category">
        <CategoryForm onSuccess={() => setAddOpen(false)} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit category">
        {editing && <CategoryForm category={editing} onSuccess={() => setEditing(null)} />}
      </Modal>
    </div>
  );
}
