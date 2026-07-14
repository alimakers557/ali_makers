export function CardSkeleton({ className = "" }) {
  return (
    <div className={`animate-pulse overflow-hidden rounded-2xl border border-border bg-surface ${className}`}>
      <div className="aspect-square bg-surface-2" />
      <div className="space-y-2 p-4">
        <div className="h-3 w-1/3 rounded bg-surface-2" />
        <div className="h-4 w-3/4 rounded bg-surface-2" />
        <div className="h-3 w-full rounded bg-surface-2" />
        <div className="h-6 w-1/2 rounded bg-surface-2" />
      </div>
    </div>
  );
}

export function CategorySkeleton() {
  return (
    <div className="aspect-4/5 animate-pulse rounded-2xl border border-border bg-surface-2" />
  );
}

export default function Grid({ count = 4, Component = CardSkeleton }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Component key={i} />
      ))}
    </>
  );
}
