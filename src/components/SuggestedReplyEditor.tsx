"use client";

import { useState } from "react";
import { Check, Pencil, X } from "lucide-react";
import { ApprovalBadge, StatusBadge } from "./Badge";
import { Ticket } from "@/lib/types";
import { Timeline } from "./Timeline";

export function SuggestedReplyEditor({ ticket }: { ticket: Ticket }) {
  const [reply, setReply] = useState(ticket.suggestedReply);
  const [approvalStatus, setApprovalStatus] = useState(ticket.approvalStatus);
  const [status, setStatus] = useState(ticket.status);
  const [events, setEvents] = useState(ticket.timeline);

  function approve(edited: boolean) {
    setApprovalStatus(edited ? "Edited + Approved" : "Approved");
    setStatus("Waiting Warehouse");
    setEvents((current) => [
      {
        id: `ev-${Date.now()}`,
        time: "Just now",
        actor: "Maya Chen",
        title: edited ? "Edited draft approved" : "Draft approved",
        detail: "Customer reply approved by a human. No automatic send occurred before approval."
      },
      ...current
    ]);
  }

  function reject() {
    setApprovalStatus("Rejected");
    setEvents((current) => [
      {
        id: `ev-${Date.now()}`,
        time: "Just now",
        actor: "Maya Chen",
        title: "AI draft rejected",
        detail: "Reply stayed internal and was not sent to the customer."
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
        className="focus-ring min-h-44 w-full rounded-lg border border-line bg-white p-4 text-sm leading-6 text-ink"
      />
      <div className="grid gap-2 sm:grid-cols-3">
        <button onClick={() => approve(false)} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-fern px-4 py-2.5 text-sm font-semibold text-white">
          <Check className="h-4 w-4" />
          Approve
        </button>
        <button onClick={() => approve(true)} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink">
          <Pencil className="h-4 w-4" />
          Edit
        </button>
        <button onClick={reject} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700">
          <X className="h-4 w-4" />
          Reject
        </button>
      </div>
      <Timeline events={events} />
    </div>
  );
}
