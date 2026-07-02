"use client";

import { useMemo, useState } from "react";
import { CheckSquare, RotateCcw, Square } from "lucide-react";
import { defaultTicketExportFieldKeys, ticketExportFields } from "@/lib/exportRows";
import { tickets } from "@/lib/mockData";
import { ExportButton } from "./ExportButton";
import { Panel, PanelBody, PanelHeader } from "./Panel";

export function ExportFieldSelector() {
  const [selectedFields, setSelectedFields] = useState<string[]>(defaultTicketExportFieldKeys);

  const selectedSet = useMemo(() => new Set(selectedFields), [selectedFields]);
  const selectedCount = selectedFields.length;

  function toggleField(fieldKey: string) {
    setSelectedFields((current) => {
      if (current.includes(fieldKey)) {
        return current.filter((key) => key !== fieldKey);
      }
      return [...current, fieldKey];
    });
  }

  function selectAll() {
    setSelectedFields(defaultTicketExportFieldKeys);
  }

  function clearOptionalFields() {
    setSelectedFields(["ticketId", "customerName", "orderNumber", "issueCategory", "status"]);
  }

  return (
    <>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-clay">Export Report / 导出报告</p>
          <h1 className="mt-1 text-3xl font-bold text-ink">Download ticket intelligence / 下载工单智能报告</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-moss">Choose which fields to include before exporting. / 导出前可以选择 Excel 里包含哪些字段。</p>
        </div>
        <ExportButton selectedFields={selectedFields} />
      </div>

      <Panel>
        <PanelHeader title="Choose Excel fields / 选择 Excel 字段" eyebrow={`${selectedCount} selected / 已选择 ${selectedCount} 个`} />
        <PanelBody>
          <div className="mb-4 flex flex-wrap gap-2">
            <button onClick={selectAll} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
              <CheckSquare className="h-4 w-4 text-fern" />
              Select all / 全选
            </button>
            <button onClick={clearOptionalFields} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-white px-3 py-2 text-sm font-semibold text-ink">
              <RotateCcw className="h-4 w-4 text-moss" />
              Basic fields / 基础字段
            </button>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {ticketExportFields.map((field) => {
              const checked = selectedSet.has(field.key);
              return (
                <label
                  key={field.key}
                  className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3 py-3 text-sm transition ${
                    checked ? "border-fern bg-emerald-50 text-ink" : "border-line bg-mist text-moss"
                  }`}
                >
                  <input type="checkbox" checked={checked} onChange={() => toggleField(field.key)} className="sr-only" />
                  {checked ? <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-fern" /> : <Square className="mt-0.5 h-4 w-4 shrink-0 text-moss" />}
                  <span>
                    <span className="block font-semibold">{field.label} / {field.labelZh}</span>
                    <span className="mt-1 block text-xs opacity-70">{field.key}</span>
                  </span>
                </label>
              );
            })}
          </div>
        </PanelBody>
      </Panel>

      <div className="mt-5 overflow-hidden rounded-lg border border-line bg-white shadow-panel">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-mist text-left text-xs font-semibold uppercase text-moss">
            <tr><th className="px-4 py-3">Ticket / 工单</th><th className="px-4 py-3">Customer / 客户</th><th className="px-4 py-3">Resolution / 方案</th><th className="px-4 py-3">Approval / 审批</th></tr>
          </thead>
          <tbody className="divide-y divide-line">
            {tickets.map((ticket) => <tr key={ticket.id}><td className="px-4 py-4 font-semibold">{ticket.id}</td><td className="px-4 py-4">{ticket.customer.name}</td><td className="px-4 py-4">{ticket.suggestedResolution}</td><td className="px-4 py-4">{ticket.approvalStatus}</td></tr>)}
          </tbody>
        </table>
      </div>
    </>
  );
}
