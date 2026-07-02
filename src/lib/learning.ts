import { Ticket } from "./types";

export type LearnedReply = {
  id: string;
  ticketId: string;
  customerName: string;
  issueCategory: string;
  productName: string;
  sku: string;
  supplier: string;
  finalReply: string;
  suggestedResolution: string;
  savedAt: string;
  edited: boolean;
};

const learnedRepliesStorageKey = "helix-learned-replies";

export function readLearnedReplies() {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(window.localStorage.getItem(learnedRepliesStorageKey) || "[]") as LearnedReply[];
  } catch {
    return [];
  }
}

export function saveLearnedReply(ticket: Ticket, finalReply: string, edited: boolean) {
  if (typeof window === "undefined") return [];

  const item = ticket.order.items[0];
  const learnedReply: LearnedReply = {
    id: `LR-${ticket.id}-${Date.now()}`,
    ticketId: ticket.id,
    customerName: ticket.customer.name,
    issueCategory: ticket.issueCategory,
    productName: item?.name || "Unknown product",
    sku: item?.sku || "Unknown SKU",
    supplier: item?.supplier || "Unknown supplier",
    finalReply,
    suggestedResolution: ticket.suggestedResolution,
    savedAt: "Just now / 刚刚",
    edited
  };

  const existing = readLearnedReplies().filter((reply) => reply.ticketId !== ticket.id);
  const next = [learnedReply, ...existing].slice(0, 50);
  window.localStorage.setItem(learnedRepliesStorageKey, JSON.stringify(next));
  window.dispatchEvent(new Event("helix-learning-updated"));
  return next;
}

export function getRelevantLearnedReplies(ticket: Ticket, limit = 3) {
  if (typeof window === "undefined") return [];

  const product = ticket.order.items[0];
  return readLearnedReplies()
    .filter((reply) => reply.ticketId !== ticket.id)
    .map((reply) => {
      const sameIssue = reply.issueCategory === ticket.issueCategory;
      const sameSku = product?.sku && reply.sku === product.sku;
      const sameSupplier = product?.supplier && reply.supplier === product.supplier;
      const score = 55 + (sameIssue ? 20 : 0) + (sameSku ? 15 : 0) + (sameSupplier ? 10 : 0);

      return {
        ...reply,
        score: Math.min(score, 98),
        matchReason: sameSku
          ? "同 SKU 已验证回复 / Same SKU verified reply"
          : sameSupplier && sameIssue
            ? "同供应商和同类问题 / Same supplier and issue type"
            : sameIssue
              ? "同类问题 / Same issue type"
              : "相关客服回复模式 / Related support pattern"
      };
    })
    .filter((reply) => reply.score >= 70)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}
