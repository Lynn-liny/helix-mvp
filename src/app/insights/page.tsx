import { AppShell } from "@/components/AppShell";
import { FeedbackForm } from "@/components/FeedbackForm";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";

export default function InsightsPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">Executive Insights / 高管洞察</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">Daily brief for James / James 的每日简报</h1>
      </div>
      <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <Panel>
          <PanelHeader title="Today at a glance / 今日概览" eyebrow="Jun 30, 2026 / 2026 年 6 月 30 日" />
          <PanelBody className="space-y-4">
            <Insight label="What happened? / 发生了什么？" value="128 new support conversations. Refund exposure is down 12%, but damaged-product complaints rose sharply. / 新增 128 个客服对话。退款风险下降 12%，但产品损坏投诉明显上升。" />
            <Insight label="Why? / 为什么？" value="A123 chair damage is concentrated in Warehouse NJ and Supplier C. This is a hypothesis backed by ticket clustering, not a confirmed defect. / A123 椅子损坏集中在 NJ 仓库和 Supplier C。这是基于工单聚类的假设，不是最终质量结论。" />
            <Insight label="Needs attention / 需要关注" value="4 overdue follow-ups and 6 SLA-risk tickets. The warehouse queue is the main bottleneck. / 4 个超期跟进，6 个 SLA 风险工单。仓库队列是主要瓶颈。" />
            <Insight label="Next action / 下一步" value="Inspect Warehouse NJ packaging for SKU A123 before the next outbound batch. Ask Supplier C for replacement leg QA notes. / 下一批发货前检查 NJ 仓库的 A123 包装，并向 Supplier C 索要替换腿的质检说明。" />
          </PanelBody>
        </Panel>
        <div className="rounded-lg border border-line bg-ink p-8 text-white shadow-panel">
          <p className="text-sm font-semibold uppercase tracking-wide text-slate-300">Founder-ready narrative / 创始人可读总结</p>
          <h2 className="mt-3 text-3xl font-bold">Helix found the support pattern before it became a refund problem. / Helix 在问题变成退款风险前发现了模式。</h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-200">The damaged chair issue is not just one customer email. It is a cross-ticket signal tied to SKU A123, Warehouse NJ, and Supplier C. / 椅子损坏不是单个客户邮件，而是与 SKU A123、NJ 仓库和 Supplier C 相关的跨工单信号。</p>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            <Mini value="+48%" label="Damaged chair complaints / 椅子损坏投诉" />
            <Mini value="91%" label="Trace to SKU A123 / 指向 SKU A123" />
            <Mini value="83%" label="Trace to Warehouse NJ / 指向 NJ 仓库" />
          </div>
        </div>
      </div>
      <div className="mt-5">
        <FeedbackForm />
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
