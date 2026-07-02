import { AppShell } from "@/components/AppShell";
import { BarList } from "@/components/BarList";
import { MetricCard } from "@/components/MetricCard";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";
import { TicketTable } from "@/components/TicketTable";
import { categoryBreakdown, managerMetrics, tickets } from "@/lib/mockData";

export default function DashboardPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">Manager Dashboard / 经理看板</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">CX health and follow-up risk / 客服健康度与跟进风险</h1>
      </div>
      <div className="mb-5 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {managerMetrics.map((metric) => <MetricCard key={metric.label} metric={metric} />)}
      </div>
      <div className="mb-5 grid gap-5 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="Complaint mix / 投诉类型分布" eyebrow="Last 7 days / 近 7 天" />
          <PanelBody>
            <BarList items={categoryBreakdown} />
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Overdue follow-ups / 超期跟进" eyebrow="Manager queue / 经理队列" />
          <PanelBody className="space-y-3">
            {tickets.filter((ticket) => ticket.followUpRequired).map((ticket) => (
              <div key={ticket.id} className="rounded-lg border border-line p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold text-ink">{ticket.id} · {ticket.customer.name}</p>
                  <span className="text-sm font-semibold text-clay">{ticket.followUpDate}</span>
                </div>
                <p className="mt-1 text-sm text-moss">{ticket.followUpState} · {ticket.suggestedResolution}</p>
              </div>
            ))}
          </PanelBody>
        </Panel>
      </div>
      <TicketTable />
    </AppShell>
  );
}
