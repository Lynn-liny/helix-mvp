"use client";

import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { ApprovalBadge, StatusBadge } from "./Badge";
import { Ticket } from "@/lib/types";
import { Timeline } from "./Timeline";
import { saveAuditEvent } from "@/lib/audit";
import { saveLearnedReply } from "@/lib/learning";

export function SuggestedReplyEditor({ ticket }: { ticket: Ticket }) {
  const [reply, setReply] = useState(ticket.suggestedReply);
  const [approvalStatus, setApprovalStatus] = useState(ticket.approvalStatus);
  const [status, setStatus] = useState(ticket.status);
  const [events, setEvents] = useState(ticket.timeline);

  function approve(edited: boolean) {
    setApprovalStatus(edited ? "Edited + Approved" : "Approved");
    setStatus("Waiting Warehouse");
    saveLearnedReply(ticket, reply, edited);
    saveAuditEvent({
      ticketId: ticket.id,
      action: "REPLY_APPROVED",
      actor: "Maya Chen",
      title: edited ? "Edited reply approved / 已编辑并批准回复" : "AI reply approved / AI 回复已批准",
      detail: "A human approved the customer-facing reply. Helix did not send anything before approval. / 人工批准了面向客户的回复。Helix 在批准前没有发送任何内容。",
      payload: {
        approvalStatus: edited ? "Edited + Approved" : "Approved",
        channel: ticket.channel,
        learned: "true"
      }
    });
    setEvents((current) => [
      {
        id: `ev-${Date.now()}`,
        time: "Just now / 刚刚",
        actor: "Maya Chen",
        title: edited ? "Edited draft approved / 已编辑并批准草稿" : "Draft approved / 草稿已批准",
        detail: "Customer reply approved by a human. No automatic send occurred before approval. / 客户回复已由人工批准，批准前不会自动发送。"
      },
      ...current
    ]);
  }

  function reject() {
    setApprovalStatus("Rejected");
    saveAuditEvent({
      ticketId: ticket.id,
      action: "REPLY_REJECTED",
      actor: "Maya Chen",
      title: "AI reply rejected / AI 回复已拒绝",
      detail: "The AI draft stayed internal and was not sent to the customer. / AI 草稿保留为内部内容，没有发送给客户。",
      payload: {
        approvalStatus: "Rejected",
        channel: ticket.channel
      }
    });
    setEvents((current) => [
      {
        id: `ev-${Date.now()}`,
        time: "Just now / 刚刚",
        actor: "Maya Chen",
        title: "AI draft rejected / AI 草稿已拒绝",
        detail: "Reply stayed internal and was not sent to the customer. / 回复保留为内部内容，没有发给客户。"
      },
      ...current
    ]);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <ApprovalBadge status={approvalStatus} />
        <StatusBadge status={status} />
      </div>
      <textarea
        value={reply}
        onChange={(event) => setReply(event.target.value)}
        data-translate-value="true"
        className="focus-ring min-h-44 w-full rounded-lg border border-line bg-white p-4 text-sm leading-6 text-ink"
      />
      <div className="grid gap-2 sm:grid-cols-3">
        <button onClick={() => approve(false)} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-fern px-4 py-2.5 text-sm font-semibold text-white">
          <Check className="h-4 w-4" />
          Approve / 批准
        </button>
        <button onClick={() => approve(true)} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink">
          <Pencil className="h-4 w-4" />
          Edit / 编辑
        </button>
        <button onClick={reject} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">
          <X className="h-4 w-4" />
          Reject / 拒绝
        </button>
      </div>
      <Timeline events={events} />
    </div>
  );
}
