// Ali Makers — shared formatting helpers.
// Catalogue data now lives in Supabase (see src/lib/queries.js + src/hooks/useCatalog.js).

export function formatPrice(value) {
  const n = Number(value) || 0;
  return `Rs ${n.toLocaleString("en-PK", { maximumFractionDigits: 0 })}`;
}
