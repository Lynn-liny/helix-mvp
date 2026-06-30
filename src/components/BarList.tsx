export function BarList({ items }: { items: Array<{ label: string; value: number }> }) {
  const max = Math.max(...items.map((item) => item.value));

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label}>
          <div className="mb-1 flex justify-between text-sm">
            <span className="font-medium text-ink">{item.label}</span>
            <span className="text-moss">{item.value}</span>
          </div>
          <div className="h-2 rounded-full bg-mist">
            <div className="h-2 rounded-full bg-fern" style={{ width: `${(item.value / max) * 100}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}
