import { AppShell } from "@/components/AppShell";
import { ExportButton } from "@/components/ExportButton";
import { InboxSearch } from "@/components/InboxSearch";
import { tickets } from "@/lib/mockData";

export default function InboxPage() {
  return (
    <AppShell>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-clay">Support Inbox / 客服收件箱</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">Tickets that need understanding / 需要被理解的客户工单</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-moss">Every row includes the customer message, Shopify order context, AI classification, SLA state, and confidence score. / 每一行都包含客户原文、Shopify 订单、AI 分类、SLA 状态和置信度。</p>
        </div>
        <ExportButton />
      </div>
      <InboxSearch />
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-xs font-semibold uppercase text-moss">Demo ticket / 演示工单</p>
          <p className="mt-1 text-lg font-bold text-ink">{tickets[0].id}</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-xs font-semibold uppercase text-moss">Pattern detected / 已发现趋势</p>
          <p className="mt-1 text-lg font-bold text-ink">A123 / NJ +48%</p>
        </div>
        <div className="rounded-lg border border-line bg-white p-4">
          <p className="text-xs font-semibold uppercase text-moss">Guardrail / 安全规则</p>
          <p className="mt-1 text-lg font-bold text-ink">No auto-send / 不自动发送</p>
        </div>
      </div>
    </AppShell>
  );
}
