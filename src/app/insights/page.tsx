import { AppShell } from "@/components/AppShell";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";

export default function InsightsPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">Executive Insights</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Daily brief for James</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Panel>
          <PanelHeader title="Today at a glance" eyebrow="Jun 30, 2026" />
          <PanelBody className="space-y-4">
            <Insight label="What happened?" value="128 new support conversations. Refund exposure is down 12%, but damaged-product complaints rose sharply." />
            <Insight label="Why?" value="A123 chair damage is concentrated in Warehouse NJ and Supplier C. This is a hypothesis backed by ticket clustering, not a confirmed defect." />
            <Insight label="Needs attention" value="4 overdue follow-ups and 6 SLA-risk tickets. The warehouse queue is the main bottleneck." />
            <Insight label="Next action" value="Inspect Warehouse NJ packaging for SKU A123 before the next outbound batch. Ask Supplier C for replacement leg QA notes." />
          </PanelBody>
        </Panel>
        <div className="rounded-lg border border-line bg-ink p-8 text-white shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Founder-ready narrative</p>
          <h2 className="mt-3 text-3xl font-bold">Helix found the support pattern before it became a refund problem.</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200">The damaged chair issue is not just one customer email. It is a cross-ticket signal tied to SKU A123, Warehouse NJ, and Supplier C. Agents get the right reply and managers get the reason behind the queue.</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Mini value="+48%" label="Damaged chair complaints" />
            <Mini value="91%" label="Trace to SKU A123" />
            <Mini value="83%" label="Trace to Warehouse NJ" />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function Insight({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg border border-line bg-mist p-4"><p className="font-semibold text-ink">{label}</p><p className="mt-2 text-sm leading-6 text-moss">{value}</p></div>;
}

function Mini({ value, label }: { value: string; label: string }) {
  return <div className="rounded-lg border border-white/20 bg-white/10 p-4"><p className="text-2xl font-bold">{value}</p><p className="mt-1 text-sm text-slate-300">{label}</p></div>;
}
