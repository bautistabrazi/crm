export function EmptyState({ message }: { message: string }) {
  return (
    <div className="rounded-lg border border-dashed border-border px-6 py-16 text-center text-sm text-muted">
      {message}
    </div>
  );
}
