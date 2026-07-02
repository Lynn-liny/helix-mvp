export type AuditAction =
  | "AI_SUMMARY_CREATED"
  | "AI_REPLY_DRAFTED"
  | "REPLY_APPROVED"
  | "REPLY_REJECTED"
  | "TICKET_COMPLETED"
  | "TICKET_REOPENED"
  | "TASK_APPROVED"
  | "TASK_STATUS_CHANGED"
  | "GUARDRAIL_CHECK";

export type AuditEvent = {
  id: string;
  ticketId: string;
  action: AuditAction;
  actor: string;
  time: string;
  title: string;
  detail: string;
  payload?: Record<string, string>;
};

const auditStorageKey = "helix-audit-events";

export function readAuditEvents() {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(window.localStorage.getItem(auditStorageKey) || "[]") as AuditEvent[];
  } catch {
    return [];
  }
}

export function saveAuditEvent(event: Omit<AuditEvent, "id" | "time">) {
  const nextEvent: AuditEvent = {
    ...event,
    id: `AUD-${Date.now()}`,
    time: "Just now / 刚刚"
  };

  const existing = readAuditEvents();
  const next = [nextEvent, ...existing].slice(0, 100);
  window.localStorage.setItem(auditStorageKey, JSON.stringify(next));
  window.dispatchEvent(new Event("helix-audit-updated"));
  return nextEvent;
}
