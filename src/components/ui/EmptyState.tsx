export function EmptyState({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="rounded-2xl border border-black/10 p-6 text-center">
      <div className="text-lg font-semibold">{title}</div>
      {desc && <div className="mt-2 text-sm text-black/60">{desc}</div>}
    </div>
  );
}