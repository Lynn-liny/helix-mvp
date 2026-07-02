import Link from "next/link";
import { notFound } from "next/navigation";
import { AITaskPanel } from "@/components/AITaskPanel";
import { AppShell } from "@/components/AppShell";
import { AuditTrail } from "@/components/AuditTrail";
import { ApprovalBadge, ConfidenceBadge, PriorityBadge, SlaBadge } from "@/components/Badge";
import { ExpandablePanel, Panel, PanelBody, PanelHeader } from "@/components/Panel";
import { SuggestedReplyEditor } from "@/components/SuggestedReplyEditor";
import { TicketCompletionStatus } from "@/components/TicketCompletionStatus";
import { TicketKeyboardNav } from "@/components/TicketKeyboardNav";
import { tickets } from "@/lib/mockData";
import { ArrowLeft, ClipboardList, FileCheck2, GitMerge, ListChecks, Paperclip, ShoppingBag, UserRound } from "lucide-react";

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  const ticket = tickets.find((item) => item.id === params.id);
  if (!ticket) notFound();
  const similarCases = getSimilarCases(ticket);
  const currentIndex = tickets.findIndex((item) => item.id === ticket.id);
  const previousTicket = currentIndex > 0 ? tickets[currentIndex - 1] : undefined;
  const nextTicket = currentIndex < tickets.length - 1 ? tickets[currentIndex + 1] : undefined;

  return (
    <AppShell>
      <div className="mb-5">
        <Link href="/" className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-moss hover:text-fern">
          <ArrowLeft className="h-4 w-4" />
          Back to inbox / 返回收件箱
        </Link>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-clay">{ticket.id} / {ticket.channel}</p>
            <h1 className="mt-1 text-3xl font-bold text-ink">{ticket.subject}</h1>
            <p className="mt-2 text-sm text-moss">{ticket.customer.name} · Shopify order / Shopify 订单 {ticket.order.orderNumber} · {ticket.assignedAgent}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PriorityBadge priority={ticket.priority} />
            <SlaBadge sla={ticket.sla} />
            <ConfidenceBadge score={ticket.aiConfidence} />
            <ApprovalBadge status={ticket.approvalStatus} />
          </div>
        </div>
      </div>
      <TicketKeyboardNav currentId={ticket.id} previousId={previousTicket?.id} nextId={nextTicket?.id} />
      <TicketCompletionStatus ticket={ticket} />

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <Panel>
            <PanelHeader title="Original customer message / 客户原始消息" eyebrow="Email / SMS / 邮件或短信" action={<Paperclip className="h-4 w-4 text-moss" />} />
            <PanelBody>
              <div className="rounded-lg border border-line bg-mist p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-moss">Original / 原文</p>
                <p className="mt-2 text-sm leading-7 text-ink">{ticket.originalMessage}</p>
              </div>
              <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">Chinese translation / 中文翻译</p>
                <p className="mt-2 text-sm leading-7 text-emerald-950">{ticket.translatedMessage}</p>
              </div>
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase text-moss">Attachments / 附件</p>
                <div className="flex flex-wrap gap-2">
                  {ticket.attachments.length ? ticket.attachments.map((file) => <span key={file} className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-moss">{file}</span>) : <span className="text-sm text-moss">No attachments / 无附件</span>}
                </div>
              </div>
            </PanelBody>
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel>
              <PanelHeader title="Customer context / 客户信息" eyebrow="History / 历史记录" action={<UserRound className="h-4 w-4 text-moss" />} />
              <PanelBody className="space-y-3 text-sm">
                <Row label="Segment / 客户类型" value={ticket.customer.segment} />
                <Row label="Location / 地址区域" value={ticket.customer.location} />
                <Row label="Lifetime value / 历史消费" value={ticket.customer.ltv} />
                <Row label="Orders / 订单数" value={`${ticket.customer.orders}`} />
                <Row label="Prior tickets / 历史工单" value={`${ticket.customer.priorTickets}`} />
                <p className="rounded-lg bg-mist p-3 leading-6 text-moss">{ticket.customer.lastContact}</p>
              </PanelBody>
            </Panel>
            <Panel>
              <PanelHeader title="Shopify order / Shopify 订单" eyebrow="Linked context / 已关联信息" action={<ShoppingBag className="h-4 w-4 text-moss" />} />
              <PanelBody className="space-y-3 text-sm">
                <Row label="Order / 订单" value={ticket.order.orderNumber} />
                <Row label="Total / 金额" value={ticket.order.total} />
                <Row label="Payment / 付款状态" value={ticket.order.financialStatus} />
                <Row label="Fulfillment / 履约状态" value={`${ticket.order.fulfillmentStatus} / ${ticket.order.warehouse}`} />
                <Row label="Tracking / 物流" value={`${ticket.order.carrier} ${ticket.order.trackingNumber}`} />
                {ticket.order.items.map((item) => (
                  <div key={item.sku} className="rounded-lg border border-line p-3">
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="mt-1 text-moss">SKU {item.sku} · {item.variant} · Supplier / 供应商 {item.supplier}</p>
                  </div>
                ))}
              </PanelBody>
            </Panel>
          </div>

          <Panel>
            <PanelHeader title="Suggested reply / 建议回复" eyebrow="Human approval required / 必须人工审核" />
            <PanelBody>
              <SuggestedReplyEditor ticket={ticket} />
            </PanelBody>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel>
            <PanelHeader title="AI summary / AI 总结" eyebrow="Structured understanding / 结构化理解" action={<ClipboardList className="h-4 w-4 text-moss" />} />
            <PanelBody className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase text-moss">Short summary / 简短总结</p>
                <p className="mt-1 text-sm leading-6 text-ink">{ticket.aiShortSummary}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-moss">Detailed summary / 详细总结</p>
                <p className="mt-1 text-sm leading-6 text-ink">{ticket.aiDetailedSummary}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Mini label="Issue category / 问题分类" value={ticket.issueCategory} />
                <Mini label="Sentiment / 客户情绪" value={ticket.sentiment} />
              </div>
            </PanelBody>
          </Panel>
          <ExpandablePanel
            title="Similar cases + suggested resolution / 相似案例和建议处理"
            eyebrow="Precedent-informed recommendation / 基于历史案例的建议"
            summary={`${similarCases.length} similar cases found. Suggested: ${ticket.suggestedResolution} / 找到 ${similarCases.length} 个相似案例。建议：${ticket.suggestedResolution}`}
            action={<GitMerge className="h-4 w-4 text-moss" />}
          >
            <div className="space-y-3">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">建议处理方式 / Suggested resolution</p>
                <p className="mt-2 text-sm leading-6 text-emerald-950">{ticket.suggestedResolution}</p>
                <div className="mt-3 rounded-lg bg-white/80 p-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">为什么这样建议 / Why this recommendation</p>
                  <p className="mt-1 text-sm leading-6 text-emerald-950">
                    Helix combines the current issue, linked order context, and similar historical outcomes before suggesting this action. / Helix 会结合当前问题、已关联订单信息和相似历史案例的处理结果，再生成这个建议。
                  </p>
                </div>
              </div>
              {similarCases.length ? (
                similarCases.map((match) => (
                  <Link key={match.ticket.id} href={`/tickets/${match.ticket.id}`} className="block rounded-lg border border-line bg-white p-4 transition hover:border-fern hover:bg-mist">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-ink">{match.ticket.id} · {match.ticket.subject}</p>
                        <p className="mt-1 text-xs text-moss">{match.ticket.customer.name} · {match.ticket.order.orderNumber}</p>
                      </div>
                      <ConfidenceBadge score={match.score} />
                    </div>
                    <div className="mt-3 grid gap-3 text-sm">
                      <Mini label="Why similar / 相似原因" value={match.reason} />
                      <Mini label="Actual resolution / 历史解决方式" value={match.ticket.suggestedResolution} />
                    </div>
                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-clay">
                      Outcome / 结果: {match.ticket.approvalStatus} · {match.ticket.followUpState}
                    </p>
                  </Link>
                ))
              ) : (
                <div className="rounded-lg border border-dashed border-line bg-mist p-4 text-sm leading-6 text-moss">
                  No strongly similar precedent found yet. / 暂未找到高相关历史案例。
                </div>
              )}
            </div>
          </ExpandablePanel>
          <ExpandablePanel
            title="AI-generated tasks + follow-up / AI 任务和跟进"
            eyebrow="Next actions / 下一步动作"
            summary={`${ticket.followUpState} · ${ticket.followUpDate || "Not scheduled"} / ${ticket.followUpState} · ${ticket.followUpDate || "未安排"}`}
            action={<ListChecks className="h-4 w-4 text-moss" />}
          >
            <AITaskPanel ticket={ticket} />
          </ExpandablePanel>
          <ExpandablePanel
            title="Audit trail / 审计记录"
            eyebrow="Trust + compliance / 信任与合规"
            summary="Shows AI, approval, and task events when needed. / 需要时查看 AI、审批和任务事件。"
            action={<FileCheck2 className="h-4 w-4 text-moss" />}
          >
            <AuditTrail ticket={ticket} />
          </ExpandablePanel>
        </div>
      </div>
    </AppShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-2 last:border-b-0">
      <span className="text-moss">{label}</span>
      <span className="text-right font-semibold text-ink">{value}</span>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-mist p-3">
      <p className="text-xs font-semibold uppercase text-moss">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}

type SimilarCase = {
  ticket: (typeof tickets)[number];
  score: number;
  reason: string;
};

function getSimilarCases(ticket: (typeof tickets)[number]): SimilarCase[] {
  const currentSkus = ticket.order.items.map((item) => item.sku.split("-")[0]);
  const currentSuppliers = ticket.order.items.map((item) => item.supplier);
  const currentProducts = ticket.order.items.map((item) => item.name.toLowerCase());

  return tickets
    .filter((candidate) => candidate.id !== ticket.id)
    .map((candidate) => {
      const candidateProducts = candidate.order.items.map((item) => item.name.toLowerCase());
      const sameSupplier = candidate.order.items.some((item) => currentSuppliers.includes(item.supplier));
      const sameSkuFamily = candidate.order.items.some((item) => currentSkus.some((sku) => item.sku.startsWith(sku)));
      const sameProductFamily = candidateProducts.some((name) => currentProducts.some((current) => name.includes("adirondack") && current.includes("adirondack")));
      const sameIssue = candidate.issueCategory === ticket.issueCategory;
      const safetyOrQualityCluster = [candidate.rootCauseHypothesis, ticket.rootCauseHypothesis].every((text) => /chair|material|supplier c|damage|mismatch/i.test(text));

      const score = 55 + (sameSupplier ? 12 : 0) + (sameSkuFamily ? 10 : 0) + (sameProductFamily ? 18 : 0) + (sameIssue ? 10 : 0) + (safetyOrQualityCluster ? 8 : 0);

      const reason =
        sameProductFamily && sameSupplier
          ? "Same product family, supplier, and quality pattern / 产品系列、供应商和质量模式相似"
          : sameProductFamily
            ? "Same product family and related complaint pattern / 产品系列和投诉模式相似"
            : sameIssue
              ? "Same issue category and resolution precedent / 问题分类和解决方式相似"
              : "Related support pattern / 相关客服问题模式";

      return {
        ticket: candidate,
        score: Math.min(score, 96),
        reason
      };
    })
    .filter((match) => match.score >= 78)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}
