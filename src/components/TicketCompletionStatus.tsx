"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Circle, Clock3, RotateCcw } from "lucide-react";
import { readAuditEvents, saveAuditEvent } from "@/lib/audit";
import { readApprovedTasks } from "@/lib/tasks";
import { Ticket } from "@/lib/types";

type CompletionItem = {
  label: string;
  complete: boolean;
  helper: string;
};

const manualCompletionStorageKey = "helix-manual-completed-tickets";

export function TicketCompletionStatus({ ticket }: { ticket: Ticket }) {
  const [refreshKey, setRefreshKey] = useState(0);
  const [manualCompleted, setManualCompleted] = useState(false);

  useEffect(() => {
    function refresh() {
      setManualCompleted(readManualCompletion(ticket.id));
      setRefreshKey((current) => current + 1);
    }

    refresh();
    window.addEventListener("helix-audit-updated", refresh);
    window.addEventListener("helix-tasks-updated", refresh);
    window.addEventListener("helix-ticket-completion-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("helix-audit-updated", refresh);
      window.removeEventListener("helix-tasks-updated", refresh);
      window.removeEventListener("helix-ticket-completion-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [ticket.id]);

  const { items, isSystemReady, isComplete, nextAction } = useMemo(() => {
    const auditEvents = readAuditEvents().filter((event) => event.ticketId === ticket.id);
    const storedTasks = readApprovedTasks().filter((task) => task.ticketId === ticket.id);
    const replyApproved =
      ticket.approvalStatus === "Approved" ||
      ticket.approvalStatus === "Edited + Approved" ||
      auditEvents.some((event) => event.action === "REPLY_APPROVED");
    const hasApprovedTasks = storedTasks.length > 0;
    const allApprovedTasksDone = hasApprovedTasks && storedTasks.every((task) => task.status === "Done");
    const followUpResolved = !ticket.followUpRequired || allApprovedTasksDone || ticket.status === "Solved" || ticket.status === "Closed";
    const slaOkay = ticket.sla !== "Breached";

    const checklist: CompletionItem[] = [
      {
        label: "客户回复已人工批准 / Customer reply approved",
        complete: replyApproved,
        helper: replyApproved ? "最终回复已经过人工确认。/ Final reply has human approval." : "先批准或编辑批准建议回复。/ Approve or edit-approve the suggested reply."
      },
      {
        label: "跟进已处理 / Follow-up handled",
        complete: followUpResolved,
        helper: followUpResolved ? "没有未完成跟进，或相关任务已完成。/ No open follow-up or related tasks are done." : `${ticket.followUpState} · ${ticket.followUpDate || "未安排 / Not scheduled"}`
      },
      {
        label: "内部任务已完成 / Internal tasks complete",
        complete: !ticket.followUpRequired || allApprovedTasksDone,
        helper: hasApprovedTasks
          ? allApprovedTasksDone
            ? "所有已批准任务都已完成。/ All approved tasks are done."
            : "去任务队列把已批准任务标记为完成。/ Mark approved tasks done in Task Queue."
          : ticket.followUpRequired
            ? "先在 AI 任务和跟进里批准需要执行的任务。/ Approve needed tasks in AI tasks + follow-up."
            : "此工单不需要内部任务。/ No internal task is required."
      },
      {
        label: "SLA 未超时 / SLA not breached",
        complete: slaOkay,
        helper: slaOkay ? `当前 SLA: ${ticket.sla}` : "SLA 已超时，需要经理关注。/ SLA breached; manager attention needed."
      }
    ];

    const firstOpenItem = checklist.find((item) => !item.complete);
    const systemReady = checklist.every((item) => item.complete);
    return {
      items: checklist,
      isSystemReady: systemReady,
      isComplete: systemReady || manualCompleted,
      nextAction: manualCompleted ? "已由人工确认完成。/ Manually marked complete." : firstOpenItem?.helper || "可以点击标记为完成。/ Ready to mark complete."
    };
  }, [manualCompleted, refreshKey, ticket]);

  function markComplete() {
    writeManualCompletion(ticket.id, true);
    saveAuditEvent({
      ticketId: ticket.id,
      action: "TICKET_COMPLETED",
      actor: ticket.assignedAgent,
      title: "Ticket manually marked complete / 工单已人工标记完成",
      detail: "Agent confirmed the ticket is complete after reviewing reply, follow-up, tasks, and SLA. / 客服核对回复、跟进、任务和 SLA 后确认工单完成。"
    });
    setManualCompleted(true);
    window.dispatchEvent(new Event("helix-ticket-completion-updated"));
  }

  function reopen() {
    writeManualCompletion(ticket.id, false);
    saveAuditEvent({
      ticketId: ticket.id,
      action: "TICKET_REOPENED",
      actor: ticket.assignedAgent,
      title: "Ticket reopened / 工单已重新打开",
      detail: "Manual completion was removed so the ticket can continue being worked. / 已取消人工完成标记，工单可以继续处理。"
    });
    setManualCompleted(false);
    window.dispatchEvent(new Event("helix-ticket-completion-updated"));
  }

  return (
    <section className={`mb-5 rounded-lg border p-4 shadow-panel ${isComplete ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"}`}>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-2">
            {isComplete ? <CheckCircle2 className="h-5 w-5 text-emerald-700" /> : <Clock3 className="h-5 w-5 text-amber-700" />}
            <p className={`text-sm font-semibold ${isComplete ? "text-emerald-900" : "text-amber-900"}`}>
              {isComplete ? "Ticket 已完成 / Ticket complete" : "Ticket 还未完成 / Ticket not complete yet"}
            </p>
          </div>
          <p className={`mt-1 text-sm leading-6 ${isComplete ? "text-emerald-900" : "text-amber-900"}`}>{nextAction}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ring-1 ${isComplete ? "bg-white text-emerald-700 ring-emerald-200" : "bg-white text-amber-700 ring-amber-200"}`}>
            {manualCompleted ? "Manual complete / 人工完成" : `${items.filter((item) => item.complete).length}/${items.length} done`}
          </span>
          {isComplete ? (
            <button onClick={reopen} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
              <RotateCcw className="h-4 w-4" />
              重新打开 / Reopen
            </button>
          ) : (
            <button onClick={markComplete} className="focus-ring inline-flex items-center gap-2 rounded-lg bg-fern px-3 py-2 text-sm font-semibold text-white">
              <CheckCircle2 className="h-4 w-4" />
              标记为完成 / Mark complete
            </button>
          )}
        </div>
      </div>
      {!isSystemReady && !manualCompleted ? (
        <div className="mt-3 rounded-lg bg-white/70 p-3 text-xs leading-5 text-amber-900">
          你仍然可以人工标记完成，但 Helix 建议先处理下面未完成项。/ You can still manually mark complete, but Helix recommends resolving the open checklist items first.
        </div>
      ) : null}
      <div className="mt-4 grid gap-2 md:grid-cols-2">
        {items.map((item) => (
          <div key={item.label} className="rounded-lg bg-white/80 p-3">
            <div className="flex items-start gap-2">
              {item.complete ? <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-700" /> : <Circle className="mt-0.5 h-4 w-4 text-amber-700" />}
              <div>
                <p className="text-sm font-semibold text-ink">{item.label}</p>
                <p className="mt-1 text-xs leading-5 text-moss">{item.helper}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {!isComplete ? (
        <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-amber-800">
          <AlertCircle className="h-4 w-4" />
          Helix 不会自动关闭 ticket，必须由人工完成剩余步骤。/ Helix does not auto-close tickets.
        </p>
      ) : null}
    </section>
  );
}

function readManualCompletion(ticketId: string) {
  if (typeof window === "undefined") return false;

  try {
    const completedTickets = JSON.parse(window.localStorage.getItem(manualCompletionStorageKey) || "[]") as string[];
    return completedTickets.includes(ticketId);
  } catch {
    return false;
  }
}

function writeManualCompletion(ticketId: string, complete: boolean) {
  if (typeof window === "undefined") return;

  const current = JSON.parse(window.localStorage.getItem(manualCompletionStorageKey) || "[]") as string[];
  const next = complete ? Array.from(new Set([...current, ticketId])) : current.filter((id) => id !== ticketId);
  window.localStorage.setItem(manualCompletionStorageKey, JSON.stringify(next));
}
