import { AppShell } from "@/components/AppShell";
import { ExportButton } from "@/components/ExportButton";
import { InboxSearch } from "@/components/InboxSearch";
import { tickets } from "@/lib/mockData";

export default function InboxPage() {
  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-clay">Support Inbox</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">Tickets that need understanding</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-moss">Every row includes the customer message, Shopify order context, AI classification, SLA state, and a visible confidence score.</p>
        </div>
        <ExportButton />
      </div>
      <InboxSearch />
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-xs font-semibold uppercase text-moss">Demo ticket</p>
          <p className="mt-1 text-lg font-bold text-ink">{tickets[0].id}</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-xs font-semibold uppercase text-moss">Pattern detected</p>
          <p className="mt-1 text-lg font-bold text-ink">A123 / NJ +48%</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-xs font-semibold uppercase text-moss">Guardrail</p>
          <p className="mt-1 text-lg font-bold text-ink">No auto-send</p>
        </div>
      </div>
    </AppShell>
  );
}
