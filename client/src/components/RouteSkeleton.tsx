export function RouteSkeleton() {
  return (
    <div className="space-y-4 py-4" aria-busy="true" aria-label="Loading">
      <div className="skeleton h-10 w-56" />
      <div className="skeleton h-4 w-full max-w-xl" />
      <div className="skeleton h-4 w-4/5 max-w-lg" />
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="skeleton h-28 w-full" />
        <div className="skeleton h-28 w-full" />
        <div className="skeleton h-28 w-full" />
        <div className="skeleton h-28 w-full" />
      </div>
    </div>
  );
}
