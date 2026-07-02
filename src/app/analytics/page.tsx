import Link from "next/link";
import { AppShell } from "@/components/AppShell";
import { BarList } from "@/components/BarList";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";
import { affectedProducts, categoryBreakdown, supplierPatterns, warehousePatterns } from "@/lib/mockData";

export default function AnalyticsPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">Complaint Analytics / Root Cause / 投诉分析与根因</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Why tickets are happening / 为什么会产生这些工单</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel>
          <PanelHeader title="Top complaint categories / 主要投诉分类" eyebrow="Current week / 本周" />
          <PanelBody><BarList items={categoryBreakdown} /></PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Average handling times / 平均处理时间" eyebrow="Operational KPIs / 运营指标" />
          <PanelBody className="grid gap-3 sm:grid-cols-3">
            <Stat label="Response / 响应" value="38m" />
            <Stat label="Resolution / 解决" value="11.4h" />
            <Stat label="Overdue / 超期" value="4" />
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Most affected products / 受影响最多的产品" eyebrow="Product signal / 产品信号" />
          <PanelBody className="space-y-3">
            {affectedProducts.map((item) => <Pattern key={item.sku} title={`${item.name} · ${item.sku}`} detail={`${item.tickets} tickets · ${item.delta} week over week`} />)}
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Warehouse issue pattern / 仓库问题模式" eyebrow="Fulfillment signal / 履约信号" />
          <PanelBody className="space-y-3">
            {warehousePatterns.map((item) => <Pattern key={item.warehouse} title={`Warehouse ${item.warehouse}`} detail={`${item.tickets} tickets · ${item.signal}`} />)}
          </PanelBody>
        </Panel>
        <Panel>
          <PanelHeader title="Supplier issue pattern / 供应商问题模式" eyebrow="Vendor signal / 供应商信号" />
          <PanelBody className="space-y-3">
            {supplierPatterns.map((item) => <Pattern key={item.supplier} title={item.supplier} detail={`${item.tickets} tickets · ${item.signal}`} />)}
          </PanelBody>
        </Panel>
        <Panel className="border-amber-200 bg-amber-50">
          <PanelHeader title="Root cause finding / 根因发现" eyebrow="High confidence / 高置信度" />
          <PanelBody>
            <p className="text-lg font-bold text-amber-900">Damaged Chair complaints increased 48%. / 椅子损坏投诉上升 48%。</p>
            <p className="mt-3 text-sm leading-6 text-amber-900">91% trace to SKU A123 and 83% trace to Warehouse NJ. / 91% 指向 SKU A123，83% 指向 NJ 仓库。Recommendation: inspect A123 packaging and ask Supplier C for a part-quality review. / 建议检查 A123 包装，并要求 Supplier C 做零件质量复查。</p>
            <Link href="/tickets/T-4821" className="mt-4 inline-flex rounded-lg bg-ink px-4 py-2 text-sm font-semibold text-white">Open evidence ticket / 打开证据工单</Link>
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
