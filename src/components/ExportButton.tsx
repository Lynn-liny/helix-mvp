"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { tickets } from "@/lib/mockData";

export function ExportButton({ selectedFields }: { selectedFields?: string[] }) {
  const [message, setMessage] = useState("");
  const query = selectedFields?.length ? `?fields=${selectedFields.join(",")}` : "";

  function handleExportClick() {
    const fieldCount = selectedFields?.length;
    setMessage(
      fieldCount
        ? `Downloading ${tickets.length} tickets with ${fieldCount} fields / 正在下载 ${tickets.length} 个工单，包含 ${fieldCount} 个字段`
        : `Downloading ${tickets.length} tickets / 正在下载 ${tickets.length} 个工单`
    );
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <a
        href={`/api/export/tickets${query}`}
        download="helix-ticket-report.xlsx"
        onClick={handleExportClick}
        className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white"
      >
        <Download className="h-4 w-4" />
        Export .xlsx / 导出 Excel
      </a>
      {message ? <p className="text-xs font-semibold text-fern">{message}</p> : null}
    </div>
  );
}
