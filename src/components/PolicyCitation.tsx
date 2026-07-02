import { ShieldCheck } from "lucide-react";
import { Ticket } from "@/lib/types";

type PolicyCitation = {
  source: string;
  allowedAction: string;
  guardrail: string;
  confidenceReason: string;
};

export function PolicyCitation({ ticket }: { ticket: Ticket }) {
  const citation = getPolicyCitation(ticket);

  return (
    <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4">
      <div className="flex items-center gap-2 text-emerald-900">
        <ShieldCheck className="h-4 w-4" />
        <p className="text-xs font-semibold uppercase tracking-wide">Policy citation / 政策依据</p>
      </div>
      <div className="mt-3 grid gap-3 text-sm">
        <PolicyRow label="Source / 来源" value={citation.source} />
        <PolicyRow label="Allowed action / 允许动作" value={citation.allowedAction} />
        <PolicyRow label="Guardrail / 限制条件" value={citation.guardrail} />
        <PolicyRow label="Confidence reason / 置信原因" value={citation.confidenceReason} />
      </div>
    </div>
  );
}

function PolicyRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/80 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">{label}</p>
      <p className="mt-1 leading-6 text-emerald-950">{value}</p>
    </div>
  );
}

function getPolicyCitation(ticket: Ticket): PolicyCitation {
  const lower = `${ticket.issueCategory} ${ticket.suggestedResolution} ${ticket.rootCauseHypothesis}`.toLowerCase();
  const firstItem = ticket.order.items[0];
  const productLabel = firstItem ? `${firstItem.name} (${firstItem.sku})` : "linked order item";

  if (lower.includes("safety") || lower.includes("collapsed")) {
    return {
      source: "Safety escalation SOP v1.3 / 安全风险升级 SOP v1.3",
      allowedAction: "Escalate to manager and Product QA before final resolution; offer replacement or refund review. / 最终处理前升级给经理和产品 QA；可提供换货或退款审核。",
      guardrail: "Do not ask the customer to continue using the affected product. No automated refund or SMS send. / 不要要求客户继续使用受影响产品；不能自动退款或自动发送短信。",
      confidenceReason: `${productLabel} has photo-backed safety language and a high-risk complaint pattern. / ${productLabel} 有照片证据和安全风险描述，属于高风险投诉模式。`
    };
  }

  if (lower.includes("missing") || lower.includes("part")) {
    return {
      source: "Replacement parts policy v2.1 / 替换零件政策 v2.1",
      allowedAction: "Ship a missing or low-cost replacement part without requiring a return. / 缺失或低价值替换零件可免退货补发。",
      guardrail: "Agent must verify order identity and shipping address before sending the part request. / 创建补发请求前，客服必须核实订单身份和收货地址。",
      confidenceReason: `${ticket.order.orderNumber} is linked and the requested part maps to a fulfilled order. / 已关联 ${ticket.order.orderNumber}，请求零件对应已履约订单。`
    };
  }

  if (lower.includes("refund")) {
    return {
      source: "Refund communication policy v1.8 / 退款沟通政策 v1.8",
      allowedAction: "Verify refund status with finance and give one clear customer-facing answer. / 先向财务核实退款状态，再给客户一个明确答复。",
      guardrail: "Never request full payment card details by SMS or email. Refund execution requires separate approval. / 不得通过短信或邮件索要完整银行卡信息；退款执行需要单独审批。",
      confidenceReason: "Customer is asking about refund timing, so the safest next step is verification before reply. / 客户询问退款时间，最安全的下一步是先核实再回复。"
    };
  }

  if (lower.includes("mismatch") || lower.includes("website") || lower.includes("old/new")) {
    return {
      source: "Product mismatch playbook v1.4 / 产品不一致处理手册 v1.4",
      allowedAction: "Check replacement inventory and offer replacement or manager-reviewed exception when product content appears mismatched. / 若实物与页面内容可能不一致，可检查替换库存并提供换货或经理审核的例外方案。",
      guardrail: "Flag ecommerce content issue separately; do not promise stock until warehouse confirms availability. / 商品页面问题需单独通知电商团队；仓库确认前不要承诺库存。",
      confidenceReason: `${productLabel} is tied to a visible product/version mismatch and similar historical cases. / ${productLabel} 与明显的产品版本/页面不一致有关，并有相似历史案例。`
    };
  }

  if (lower.includes("damage") || lower.includes("damaged") || lower.includes("crack")) {
    return {
      source: "Damaged item replacement policy v2.2 / 损坏商品替换政策 v2.2",
      allowedAction: "Offer replacement part or replacement item when photos support carrier/product damage. / 当照片支持运输或产品损坏时，可提供替换零件或换货。",
      guardrail: "No return required only when the part is low-value or warehouse/manager confirms exception. / 仅在低价值零件或仓库/经理确认例外时，才可免退货。",
      confidenceReason: `${ticket.order.orderNumber} is linked to ${ticket.order.warehouse} warehouse and supplier ${firstItem?.supplier || "record"}. / ${ticket.order.orderNumber} 已关联 ${ticket.order.warehouse} 仓库和供应商记录。`
    };
  }

  return {
    source: "General customer-care SOP / 通用客服 SOP",
    allowedAction: "Use the suggested resolution as a draft recommendation after human review. / 人工审核后可将建议方案作为草稿处理方向。",
    guardrail: "Customer-facing actions require Approve/Edit/Reject; Helix does not auto-send. / 面向客户的动作必须经过批准/编辑/拒绝；Helix 不会自动发送。",
    confidenceReason: "The recommendation is grounded in linked order context and AI classification. / 建议基于已关联订单信息和 AI 分类。"
  };
}
