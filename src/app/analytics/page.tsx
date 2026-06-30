import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { BarList } from "@/components/BarList";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";
import { affectedProducts, categoryBreakdown, supplierPatterns, warehousePatterns } from "@/lib/mockData";

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">Complaint Analytics / Root Cause</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Why tickets are happening</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="Top complaint categories" eyebrow="Current week" />
          <PanelBody><BarList items={categoryBreakdown} /></PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Average handling times" eyebrow="Operational KPIs" />
          <PanelBody className="grid gap-3 sm:grid-cols-3">
            <Stat label="Response" value="38m" />
            <Stat label="Resolution" value="11.4h" />
            <Stat label="Overdue" value="4" />
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Most affected products" eyebrow="Product signal" />
          <PanelBody className="space-y-3">
            {affectedProducts.map((item) => <Pattern key={item.sku} title={`${item.name} · ${item.sku}`} detail={`${item.tickets} tickets · ${item.delta} week over week`} />)}
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Warehouse issue pattern" eyebrow="Fulfillment signal" />
          <PanelBody className="space-y-3">
            {warehousePatterns.map((item) => <Pattern key={item.warehouse} title={`Warehouse ${item.warehouse}`} detail={`${item.tickets} tickets · ${item.signal}`} />)}
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Supplier issue pattern" eyebrow="Vendor signal" />
          <PanelBody className="space-y-3">
            {supplierPatterns.map((item) => <Pattern key={item.supplier} title={item.supplier} detail={`${item.tickets} tickets · ${item.signal}`} />)}
          </PanelBody>
        </Panel>
        <Panel className="border-amber-200 bg-amber-50">
          <PanelHeader title="Root cause finding" eyebrow="High confidence" />
          <PanelBody>
            <p className="text-lg font-bold text-amber-900">Damaged Chair complaints increased 48%.</p>
            <p className="mt-3 text-sm leading-6 text-amber-900">91% trace to SKU A123 and 83% trace to Warehouse NJ. The strongest recommendation is to inspect Warehouse NJ packaging for A123 and request a Supplier C part-quality review.</p>
            <Link href="/tickets/T-4821" className="mt-4 inline-flex rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white">Open evidence ticket</Link>
          </PanelBody>
        </Panel>
      </div>
    </AppShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-lg border border-line bg-mist p-4"><p className="text-xs font-semibold uppercase text-moss">{label}</p><p className="mt-2 text-2xl font-bold text-ink">{value}</p></div>;
}

function Pattern({ title, detail }: { title: string; detail: string }) {
  return <div className="rounded-lg border border-line bg-white p-4"><p className="font-semibold text-ink">{title}</p><p className="mt-1 text-sm text-moss">{detail}</p></div>;
}
