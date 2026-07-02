"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, ClipboardCheck, Pencil, X } from "lucide-react";
import { AITask, buildTasks, saveApprovedTask, TaskStatus } from "@/lib/tasks";
import { Ticket } from "@/lib/types";

const riskStyles: Record<AITask["risk"], string> = {
  Normal: "bg-mist text-moss ring-line",
  High: "bg-orange-50 text-orange-700 ring-orange-200",
  Urgent: "bg-red-50 text-red-700 ring-red-200"
};

const statusStyles: Record<TaskStatus, string> = {
  Proposed: "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Dismissed: "bg-slate-100 text-slate-600 ring-slate-200",
  "In Progress": "bg-blue-50 text-blue-700 ring-blue-200",
  Done: "bg-slate-100 text-slate-700 ring-slate-200"
};

export function AITaskPanel({ ticket }: { ticket: Ticket }) {
  const proposedTasks = useMemo(() => buildTasks(ticket), [ticket]);
  const [tasks, setTasks] = useState(proposedTasks);

  function updateTask(taskId: string, status: TaskStatus) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId) return task;
        if (status === "Approved") return saveApprovedTask(task);
        return { ...task, status };
      })
    );
  }

  function reviseTask(taskId: string, field: keyof Pick<AITask, "title" | "owner" | "due" | "reason" | "risk">, value: string) {
    setTasks((current) =>
      current.map((task) => {
        if (task.id !== taskId || task.status === "Approved") return task;
        return { ...task, [field]: value };
      })
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-sm leading-6 text-moss">
        Helix converted the resolution into internal work items. Tasks stay proposed until a human approves them. / Helix 把解决方案转换成内部工作任务。任务在人工批准前不会真正执行。
      </p>
      <div className="rounded-lg border border-blue-200 bg-blue-50 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">跟进状态 / Follow-up state</p>
            <p className="mt-1 text-sm font-semibold text-blue-950">{ticket.followUpState}</p>
          </div>
          <span className="rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-blue-700 ring-1 ring-blue-200">
            {ticket.followUpRequired ? "需要跟进 / Required" : "无需跟进 / Not required"}
          </span>
        </div>
        <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
          <Mini label="截止日期 / Due" value={ticket.followUpDate || "未安排 / Not scheduled"} />
          <Mini label="负责人 / Owner" value={ticket.followUpState.includes("Warehouse") ? `Warehouse ${ticket.order.warehouse}` : ticket.assignedAgent} />
          <Mini label="当前状态 / Status" value={ticket.status} />
        </div>
        {ticket.internalNotes.length ? (
          <div className="mt-3 rounded-lg bg-white/80 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">内部备注 / Internal notes</p>
            <ul className="mt-2 space-y-1 text-sm leading-6 text-blue-950">
              {ticket.internalNotes.map((note) => <li key={note}>{note}</li>)}
            </ul>
          </div>
        ) : null}
      </div>
      {tasks.map((task) => (
        <div key={task.id} className="rounded-lg border border-line bg-white p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-clay">
                <Pencil className="h-3.5 w-3.5" />
                可修改下一步动作 / Revise next action
              </p>
              <label className="mt-2 block">
                <span className="text-xs font-semibold uppercase tracking-wide text-moss">任务 / Task</span>
                <input
                  value={task.title}
                  onChange={(event) => reviseTask(task.id, "title", event.target.value)}
                  disabled={task.status === "Approved"}
                  className="focus-ring mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink disabled:bg-slate-50 disabled:text-slate-500"
                />
              </label>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${riskStyles[task.risk]}`}>
                {task.risk} / {task.risk === "Urgent" ? "紧急" : task.risk === "High" ? "高" : "普通"}
              </span>
              <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[task.status]}`}>
                {task.status} / {task.status === "Approved" ? "已批准" : task.status === "Dismissed" ? "已忽略" : "待批准"}
              </span>
            </div>
          </div>

          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <label>
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">负责人 / Owner</span>
              <input
                value={task.owner}
                onChange={(event) => reviseTask(task.id, "owner", event.target.value)}
                disabled={task.status === "Approved"}
                className="focus-ring mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink disabled:bg-slate-50 disabled:text-slate-500"
              />
            </label>
            <label>
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">截止时间 / Due</span>
              <input
                value={task.due}
                onChange={(event) => reviseTask(task.id, "due", event.target.value)}
                disabled={task.status === "Approved"}
                className="focus-ring mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink disabled:bg-slate-50 disabled:text-slate-500"
              />
            </label>
            <label>
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">风险 / Risk</span>
              <select
                value={task.risk}
                onChange={(event) => reviseTask(task.id, "risk", event.target.value)}
                disabled={task.status === "Approved"}
                className="focus-ring mt-1 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink disabled:bg-slate-50 disabled:text-slate-500"
              >
                <option value="Normal">普通 / Normal</option>
                <option value="High">高 / High</option>
                <option value="Urgent">紧急 / Urgent</option>
              </select>
            </label>
          </div>

          <div className="mt-3 rounded-lg bg-mist p-3">
            <label>
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">推荐原因 / Why Helix proposed this</span>
              <textarea
                value={task.reason}
                onChange={(event) => reviseTask(task.id, "reason", event.target.value)}
                disabled={task.status === "Approved"}
                className="focus-ring mt-1 min-h-24 w-full rounded-lg border border-line bg-white px-3 py-2 text-sm leading-6 text-ink disabled:bg-slate-50 disabled:text-slate-500"
              />
            </label>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2">
            <button
              onClick={() => updateTask(task.id, "Approved")}
              disabled={task.status === "Approved"}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-fern px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              <CheckCircle2 className="h-4 w-4" />
              Approve task / 批准任务
            </button>
            <button
              onClick={() => updateTask(task.id, "Dismissed")}
              disabled={task.status === "Dismissed"}
              className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink disabled:cursor-not-allowed disabled:text-slate-400"
            >
              <X className="h-4 w-4" />
              Dismiss / 忽略
            </button>
          </div>
        </div>
      ))}
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-900">
        <span className="inline-flex items-center gap-2 font-semibold">
          <ClipboardCheck className="h-4 w-4" />
          Approval guardrail / 审批保护
        </span>
        <p className="mt-1">Approved tasks are still internal only; no customer reply, refund, or Shopify mutation happens automatically. / 批准任务仍然只是内部动作，不会自动给客户发消息、退款或修改 Shopify 订单。</p>
      </div>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-white/80 p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{label}</p>
      <p className="mt-1 font-semibold text-blue-950">{value}</p>
    </div>
  );
}
