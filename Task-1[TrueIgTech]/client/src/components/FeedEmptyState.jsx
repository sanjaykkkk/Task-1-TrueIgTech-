export function FeedEmptyState() {
  return (
    <div className="rounded-2xl border border-divider bg-card p-12 text-center shadow-card">
      <h2 className="text-xl font-semibold text-primary">Your feed is quiet</h2>
      <p className="mt-2 text-sm text-secondary">
        Follow other creators or share your first moment to see updates here.
      </p>
    </div>
  );
}
