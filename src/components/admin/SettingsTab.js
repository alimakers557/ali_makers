"use client";

import { useState } from "react";
import { useQueryClient, useMutation } from "@tanstack/react-query";
import { createClient } from "@/utils/supabase/client";
import { updateStoreSettings } from "@/lib/queries";
import { useStoreSettings } from "@/hooks/useCatalog";
import { formatPrice } from "@/lib/data";
import AccountSettings from "@/components/admin/AccountSettings";

export default function SettingsTab() {
  const { data: settings, isLoading } = useStoreSettings();

  return (
    <div>
      <span className="eyebrow">Store management</span>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight">Settings</h1>
      <p className="mt-2 text-sm text-muted">Controls what customers see at checkout, and your admin account.</p>

      <div className="mt-8 max-w-lg rounded-2xl border border-border bg-surface p-6">
        <h2 className="font-bold">Shipping</h2>

        {isLoading || !settings ? (
          <div className="mt-5 space-y-4">
            <div className="h-11 animate-pulse rounded-xl bg-surface-2" />
            <div className="h-11 animate-pulse rounded-xl bg-surface-2" />
          </div>
        ) : (
          // key forces a fresh mount (and fresh initial state) whenever settings reload
          <ShippingForm key={`${settings.shippingFee}-${settings.freeShippingThreshold}`} settings={settings} />
        )}
      </div>

      <AccountSettings />
    </div>
  );
}

function ShippingForm({ settings }) {
  const supabase = createClient();
  const queryClient = useQueryClient();
  const [form, setForm] = useState({
    shippingFee: String(settings.shippingFee),
    freeShippingThreshold: String(settings.freeShippingThreshold),
  });
  const [error, setError] = useState("");

  const mutation = useMutation({
    mutationFn: () => {
      const shippingFee = Number(form.shippingFee);
      const freeShippingThreshold = Number(form.freeShippingThreshold);
      if (Number.isNaN(shippingFee) || shippingFee < 0) throw new Error("Enter a valid shipping fee.");
      if (Number.isNaN(freeShippingThreshold) || freeShippingThreshold < 0) {
        throw new Error("Enter a valid free-shipping threshold.");
      }
      return updateStoreSettings(supabase, { shippingFee, freeShippingThreshold });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["storeSettings"] });
      setError("");
    },
    onError: (err) => setError(err.message || "Something went wrong."),
  });

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        mutation.mutate();
      }}
    >
      {error && <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-500">{error}</p>}
      {mutation.isSuccess && !error && (
        <p className="mt-3 rounded-lg bg-pitch/10 px-3 py-2 text-sm text-pitch">Settings saved.</p>
      )}

      <div className="mt-5 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Shipping fee (Rs)</label>
          <input
            value={form.shippingFee}
            onChange={update("shippingFee")}
            type="number"
            min="0"
            step="1"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
          <p className="mt-1 text-xs text-muted">
            Charged on orders below the free-shipping threshold.
          </p>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Free shipping threshold (Rs)</label>
          <input
            value={form.freeShippingThreshold}
            onChange={update("freeShippingThreshold")}
            type="number"
            min="0"
            step="1"
            className="w-full rounded-xl border border-border bg-surface px-3 py-2.5 text-sm outline-none focus:border-pitch"
          />
          <p className="mt-1 text-xs text-muted">
            Orders at or above this subtotal ship free.
          </p>
        </div>

        {form.shippingFee && form.freeShippingThreshold && (
          <p className="rounded-lg bg-surface-2 px-3 py-2 text-xs text-muted">
            Example: an order of {formatPrice(Number(form.freeShippingThreshold) - 1)} pays{" "}
            {formatPrice(Number(form.shippingFee))} shipping; {formatPrice(Number(form.freeShippingThreshold))}{" "}
            or more ships free.
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={mutation.isPending}
        className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-pitch font-semibold text-ink transition-colors hover:bg-pitch-dark disabled:opacity-60"
      >
        {mutation.isPending ? "Saving…" : "Save settings"}
      </button>
    </form>
  );
}
