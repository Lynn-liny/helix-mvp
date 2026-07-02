export function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-lg border border-line bg-white shadow-panel ${className}`}>{children}</section>;
}

export function PanelHeader({ title, eyebrow, action }: { title: string; eyebrow?: string; action?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
      <div>
        {eyebrow ? <p className="text-xs font-semibold uppercase tracking-wide text-clay">{eyebrow}</p> : null}
        <h2 className="text-base font-semibold text-ink">{title}</h2>
      </div>
      {action}
    </div>
  );
}

export function PanelBody({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`p-5 ${className}`}>{children}</div>;
}

export function ExpandablePanel({
  title,
  eyebrow,
  summary,
  action,
  children,
  defaultOpen = false
}: {
  title: string;
  eyebrow?: string;
  summary?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  return (
    <details className="group rounded-lg border border-line bg-white shadow-panel" open={defaultOpen}>
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 marker:hidden">
        <div>
          {eyebrow ? <p className="text-xs font-semibold uppercase tracking-wide text-clay">{eyebrow}</p> : null}
          <h2 className="text-base font-semibold text-ink">{title}</h2>
          {summary ? <p className="mt-1 text-sm leading-6 text-moss">{summary}</p> : null}
        </div>
        <div className="flex shrink-0 items-center gap-3">
          {action}
          <span className="rounded-lg border border-line px-2 py-1 text-xs font-semibold text-moss group-open:hidden">Open / 展开</span>
          <span className="hidden rounded-lg border border-line px-2 py-1 text-xs font-semibold text-moss group-open:inline-flex">Close / 收起</span>
        </div>
      </summary>
      <div className="border-t border-line p-5">{children}</div>
    </details>
  );
}
