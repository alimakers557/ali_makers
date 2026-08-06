"use client";

import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import AdminLogin from "@/components/admin/AdminLogin";
import AdminShell from "@/components/admin/AdminShell";
import OverviewTab from "@/components/admin/OverviewTab";
import CategoriesTab from "@/components/admin/CategoriesTab";
import ProductsTab from "@/components/admin/ProductsTab";
import BlogTab from "@/components/admin/BlogTab";
import SettingsTab from "@/components/admin/SettingsTab";

export default function AdminPage() {
  const { user, isLoading, signOut } = useAuth();
  const [tab, setTab] = useState("overview");

  if (isLoading) {
    return <div className="mx-auto max-w-7xl px-4 py-28 text-center text-muted">Loading…</div>;
  }

  if (!user) {
    return <AdminLogin />;
  }

  return (
    <AdminShell active={tab} onChange={setTab} email={user.email} onSignOut={signOut}>
      {tab === "overview" && <OverviewTab onNavigate={setTab} />}
      {tab === "categories" && <CategoriesTab />}
      {tab === "products" && <ProductsTab />}
      {tab === "blog" && <BlogTab />}
      {tab === "settings" && <SettingsTab />}
    </AdminShell>
  );
}
