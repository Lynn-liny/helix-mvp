import { AppShell } from "@/components/AppShell";
import { ExportButton } from "@/components/ExportButton";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";
import { tickets } from "@/lib/mockData";

const columns = ["Ticket ID", "Customer Name", "Order Number", "Channel", "Issue Category", "AI Summary", "Priority", "Status", "Suggested Resolution", "Suggested Reply", "Approval Status", "Follow-up Required", "Follow-up Date", "Assigned Agent", "Last Updated"];

export default function ExportPage() {
  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-clay">Export Report</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">Download ticket intelligence</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-moss">Exports the current mock ticket and report data into an Excel workbook for manager or operations review.</p>
        </div>
        <ExportButton />
      </div>
      <Panel>
        <PanelHeader title="Excel fields included" eyebrow="helix-ticket-report.xlsx" />
        <PanelBody>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {columns.map((column) => <div key={column} className="rounded-lg border border-line bg-mist px-3 py-2 text-sm font-semibold text-ink">{column}</div>)}
          </div>
        </PanelBody>
      </Panel>
      <div className="mt-5 overflow-hidden rounded-lg border border-line bg-white shadow-panel">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-mist text-left text-xs font-semibold uppercase text-moss">
            <tr><th className="px-4 py-3">Ticket</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Resolution</th><th className="px-4 py-3">Approval</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {tickets.map((ticket) => <tr key={ticket.id}><td className="px-4 py-4 font-semibold">{ticket.id}</td><td className="px-4 py-4">{ticket.customer.name}</td><td className="px-4 py-4">{ticket.suggestedResolution}</td><td className="px-4 py-4">{ticket.approvalStatus}</td></tr>)}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
