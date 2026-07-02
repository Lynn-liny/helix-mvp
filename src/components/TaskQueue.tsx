"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, Filter, PlayCircle, PlusCircle, RotateCcw } from "lucide-react";
import { tickets } from "@/lib/mockData";
import { AITask, buildTasks, readApprovedTasks, saveApprovedTask, TaskStatus, updateStoredTaskStatus } from "@/lib/tasks";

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

export function TaskQueue() {
  const [tasks, setTasks] = useState<AITask[]>([]);
  const [statusFilter, setStatusFilter] = useState<"All" | TaskStatus>("All");
  const [riskFilter, setRiskFilter] = useState<"All" | AITask["risk"]>("All");

  useEffect(() => {
    function syncTasks() {
      setTasks(readApprovedTasks());
    }

    syncTasks();
    window.addEventListener("helix-tasks-updated", syncTasks);
    window.addEventListener("storage", syncTasks);
    return () => {
      window.removeEventListener("helix-tasks-updated", syncTasks);
      window.removeEventListener("storage", syncTasks);
    };
  }, []);

  function updateStatus(taskId: string, status: TaskStatus) {
    setTasks(updateStoredTaskStatus(taskId, status));
  }

  function loadDemoTasks() {
    const demoIds = ["SMS-7391", "SMS-7701", "SMS-8100", "T-4821", "T-4817"];
    demoIds
      .map((ticketId) => tickets.find((ticket) => ticket.id === ticketId))
      .filter(Boolean)
      .flatMap((ticket) => buildTasks(ticket!))
      .forEach((task) => saveApprovedTask(task));
    setTasks(readApprovedTasks());
  }

  function resetFilters() {
    setStatusFilter("All");
    setRiskFilter("All");
  }

  const openTasks = tasks.filter((task) => task.status !== "Done");
  const doneTasks = tasks.filter((task) => task.status === "Done");
  const visibleTasks = tasks.filter((task) => {
    const matchesStatus = statusFilter === "All" || task.status === statusFilter;
    const matchesRisk = riskFilter === "All" || task.risk === riskFilter;
    return matchesStatus && matchesRisk;
  });

  return (
    <div className="space-y-5">
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="已批准任务 / Approved tasks" value={`${tasks.length}`} />
        <Metric label="待完成任务 / Open work" value={`${openTasks.length}`} />
        <Metric label="已完成 / Completed" value={`${doneTasks.length}`} />
      </div>

      <div className="rounded-lg border border-line bg-white shadow-panel">
        <div className="flex flex-col gap-4 border-b border-line px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-clay">内部运营 / Internal operations</p>
            <h2 className="text-base font-semibold text-ink">已批准任务队列 / Approved task queue</h2>
          </div>
          <button onClick={loadDemoTasks} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-fern px-3 py-2 text-sm font-semibold text-white">
            <PlusCircle className="h-4 w-4" />
            加载演示任务 / Load demo tasks
          </button>
        </div>
        <div className="grid gap-3 border-b border-line bg-mist/60 px-5 py-4 md:grid-cols-[1fr_1fr_auto]">
          <label className="text-sm font-semibold text-ink">
            <span className="mb-1 flex items-center gap-2 text-xs uppercase tracking-wide text-moss">
              <Filter className="h-3.5 w-3.5" />
              状态 / Status
            </span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as "All" | TaskStatus)} className="focus-ring w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink">
              <option value="All">全部状态 / All statuses</option>
              <option value="Approved">已批准 / Approved</option>
              <option value="In Progress">处理中 / In progress</option>
              <option value="Done">已完成 / Done</option>
            </select>
          </label>
          <label className="text-sm font-semibold text-ink">
            <span className="mb-1 block text-xs uppercase tracking-wide text-moss">风险 / Risk</span>
            <select value={riskFilter} onChange={(event) => setRiskFilter(event.target.value as "All" | AITask["risk"])} className="focus-ring w-full rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink">
              <option value="All">全部风险 / All risks</option>
              <option value="Urgent">紧急 / Urgent</option>
              <option value="High">高 / High</option>
              <option value="Normal">普通 / Normal</option>
            </select>
          </label>
          <button onClick={resetFilters} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink md:self-end">
            <RotateCcw className="h-4 w-4" />
            重置 / Reset
          </button>
        </div>
        <div className="p-5">
          {tasks.length ? (
            <div className="space-y-3">
              <p className="text-sm text-moss">正在显示 {visibleTasks.length} / {tasks.length} 个任务 / Showing {visibleTasks.length} of {tasks.length} tasks</p>
              {visibleTasks.length ? visibleTasks.map((task) => (
                <article key={task.id} className="rounded-lg border border-line bg-white p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <Link href={`/tickets/${task.ticketId}`} className="text-sm font-semibold text-ink hover:text-fern">
                        {task.title}
                      </Link>
                      <p className="mt-1 text-xs text-moss">
                        {task.ticketId} · {task.customerName} · {task.orderNumber}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${riskStyles[task.risk]}`}>
                        {task.risk === "Urgent" ? "紧急" : task.risk === "High" ? "高" : "普通"} / {task.risk}
                      </span>
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyles[task.status]}`}>
                        {task.status === "Done" ? "已完成" : task.status === "In Progress" ? "处理中" : "已批准"} / {task.status}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                    <Mini label="负责人 / Owner" value={task.owner} />
                    <Mini label="截止时间 / Due" value={task.due} />
                    <Mini label="批准时间 / Approved" value={task.approvedAt || "刚刚 / Just now"} />
                  </div>

                  <p className="mt-3 rounded-lg bg-mist p-3 text-sm leading-6 text-moss">{task.reason}</p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button onClick={() => updateStatus(task.id, "Approved")} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
                      <Clock3 className="h-4 w-4" />
                      已批准 / Approved
                    </button>
                    <button onClick={() => updateStatus(task.id, "In Progress")} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700">
                      <PlayCircle className="h-4 w-4" />
                      处理中 / In progress
                    </button>
                    <button onClick={() => updateStatus(task.id, "Done")} className="focus-ring inline-flex items-center gap-2 rounded-lg bg-fern px-3 py-2 text-sm font-semibold text-white">
                      <CheckCircle2 className="h-4 w-4" />
                      完成 / Done
                    </button>
                  </div>
                </article>
              )) : (
                <div className="rounded-lg border border-dashed border-line bg-mist p-6 text-sm leading-6 text-moss">
                  当前筛选条件下没有任务。/ No tasks match the current filters.
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-lg border border-dashed border-line bg-mist p-6 text-sm leading-6 text-moss">
              还没有已批准任务。打开一个工单并批准 AI 生成任务后，它会出现在这里。也可以点击上方按钮加载演示任务。/ No approved tasks yet. Open a ticket and approve an AI-generated task, or load demo tasks above.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-white p-4 shadow-panel">
      <p className="text-xs font-semibold uppercase tracking-wide text-moss">{label}</p>
      <p className="mt-1 text-2xl font-bold text-ink">{value}</p>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-mist p-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-moss">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}
