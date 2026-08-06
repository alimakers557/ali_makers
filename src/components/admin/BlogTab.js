"use client";

import { useState } from "react";
import Modal from "@/components/Modal";
import BlogTable from "@/components/admin/BlogTable";
import BlogForm from "@/components/admin/BlogForm";

export default function BlogTab() {
  const [addOpen, setAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="eyebrow">Store management</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Blog</h1>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-pitch px-5 text-sm font-semibold text-ink transition-colors hover:bg-pitch-dark"
        >
          + New post
        </button>
      </div>

      <div className="mt-8">
        <BlogTable onEdit={setEditing} />
      </div>

      <Modal open={addOpen} onClose={() => setAddOpen(false)} title="New post" maxWidth="max-w-2xl">
        <BlogForm onSuccess={() => setAddOpen(false)} />
      </Modal>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit post" maxWidth="max-w-2xl">
        {editing && <BlogForm post={editing} onSuccess={() => setEditing(null)} />}
      </Modal>
    </div>
  );
}
