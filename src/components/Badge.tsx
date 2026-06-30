import { ApprovalStatus, Priority, TicketStatus } from "@/lib/types";

const statusStyles: Record<TicketStatus, string> = {
  Open: "bg-blue-50 text-blue-700 ring-blue-200",
  "Waiting Warehouse": "bg-amber-50 text-amber-700 ring-amber-200",
  "Waiting Customer": "bg-purple-50 text-purple-700 ring-purple-200",
  Solved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Closed: "bg-slate-100 text-slate-700 ring-slate-200"
};

const priorityStyles: Record<Priority, string> = {
  Low: "bg-slate-100 text-slate-600 ring-slate-200",
  Normal: "bg-mist text-moss ring-line",
  High: "bg-orange-50 text-orange-700 ring-orange-200",
  Urgent: "bg-red-50 text-red-700 ring-red-200"
};

const approvalStyles: Record<ApprovalStatus, string> = {
  "Pending Review": "bg-amber-50 text-amber-700 ring-amber-200",
  Approved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Edited + Approved": "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Rejected: "bg-red-50 text-red-700 ring-red-200"
};

export function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${className}`}>{children}</span>;
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return <Badge className={statusStyles[status]}>{status}</Badge>;
}

export function PriorityBadge({ priority }: { priority: Priority }) {
  return <Badge className={priorityStyles[priority]}>{priority}</Badge>;
}

export function SlaBadge({ sla }: { sla: string }) {
  const style =
    sla === "Breached" ? "bg-red-50 text-red-700 ring-red-200" : sla === "At Risk" ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-emerald-50 text-emerald-700 ring-emerald-200";
  return <Badge className={style}>{sla}</Badge>;
}

export function ConfidenceBadge({ score }: { score: number }) {
  const style = score >= 85 ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : score >= 60 ? "bg-amber-50 text-amber-700 ring-amber-200" : "bg-red-50 text-red-700 ring-red-200";
  return <Badge className={style}>{score}% AI</Badge>;
}

export function ApprovalBadge({ status }: { status: ApprovalStatus }) {
  return <Badge className={approvalStyles[status]}>{status}</Badge>;
}
