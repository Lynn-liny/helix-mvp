"use client";

import { useEffect, useMemo, useState } from "react";
import { FileCheck2, ShieldCheck } from "lucide-react";
import { AuditEvent, readAuditEvents } from "@/lib/audit";
import { Ticket } from "@/lib/types";

export function AuditTrail({ ticket }: { ticket: Ticket }) {
  const baseline = useMemo(() => buildBaselineAudit(ticket), [ticket]);
  const [events, setEvents] = useState<AuditEvent[]>(baseline);

  useEffect(() => {
    function syncEvents() {
      const stored = readAuditEvents().filter((event) => event.ticketId === ticket.id);
      setEvents([...stored, ...baseline]);
    }

    syncEvents();
    window.addEventListener("helix-audit-updated", syncEvents);
    window.addEventListener("storage", syncEvents);
    return () => {
      window.removeEventListener("helix-audit-updated", syncEvents);
      window.removeEventListener("storage", syncEvents);
    };
  }, [baseline, ticket.id]);

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm leading-6 text-emerald-900">
        <span className="inline-flex items-center gap-2 font-semibold">
          <ShieldCheck className="h-4 w-4" />
          Zero auto-send policy / 零自动发送原则
        </span>
        <p className="mt-1">Every customer-facing reply and operational task is logged and requires a human action before execution. / 每个面向客户的回复和运营任务都会记录，并且执行前都需要人工动作。</p>
      </div>

      <div className="space-y-3">
        {events.map((event) => (
          <article key={event.id} className="rounded-lg border border-line bg-white p-4">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 rounded-lg bg-mist p-2 text-fern">
                <FileCheck2 className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <p className="text-sm font-semibold text-ink">{event.title}</p>
                  <p className="text-xs font-semibold uppercase tracking-wide text-clay">{event.time}</p>
                </div>
                <p className="mt-1 text-xs text-moss">{event.actor} · {event.action}</p>
                <p className="mt-2 text-sm leading-6 text-moss">{event.detail}</p>
                {event.payload ? (
                  <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                    {Object.entries(event.payload).map(([key, value]) => (
                      <div key={key} className="rounded-lg bg-mist px-3 py-2">
                        <span className="font-semibold text-moss">{key}</span>
                        <span className="ml-2 text-ink">{value}</span>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function buildBaselineAudit(ticket: Ticket): AuditEvent[] {
  return [
    {
      id: `${ticket.id}-audit-guardrail`,
      ticketId: ticket.id,
      action: "GUARDRAIL_CHECK",
      actor: "Helix Policy Engine",
      time: "Before draft / 草稿生成前",
      title: "Human approval required / 必须人工审核",
      detail: "Helix marked this ticket as approval-gated. No reply, refund, order edit, or task can execute silently. / Helix 已将此工单标记为必须审批；回复、退款、订单修改或任务都不能静默执行。",
      payload: {
        rule: "no_auto_send",
        channel: ticket.channel
      }
    },
    {
      id: `${ticket.id}-audit-reply`,
      ticketId: ticket.id,
      action: "AI_REPLY_DRAFTED",
      actor: "Helix AI",
      time: ticket.lastUpdated,
      title: "AI reply drafted / AI 回复草稿已生成",
      detail: "Draft reply was created from the customer message, Shopify context, suggested resolution, and prior pattern signal. / 回复草稿由客户消息、Shopify 信息、建议解决方案和历史趋势信号生成。",
      payload: {
        confidence: `${ticket.aiConfidence}%`,
        approvalStatus: ticket.approvalStatus
      }
    },
    {
      id: `${ticket.id}-audit-summary`,
      ticketId: ticket.id,
      action: "AI_SUMMARY_CREATED",
      actor: "Helix AI",
      time: ticket.lastUpdated,
      title: "Structured understanding generated / 结构化理解已生成",
      detail: "AI summary, issue category, sentiment, root-cause hypothesis, and suggested resolution were attached to the ticket. / AI 总结、问题分类、客户情绪、根因假设和建议解决方案已写入工单。",
      payload: {
        category: ticket.issueCategory,
        sentiment: ticket.sentiment
      }
    }
  ];
}
