"use client";

import { useState } from "react";
import { Download } from "lucide-react";
import { tickets } from "@/lib/mockData";

export function ExportButton() {
  const [message, setMessage] = useState("");

  function handleExportClick() {
    setMessage(`Downloading ${tickets.length} tickets`);
  }

  return (
    <div className="flex flex-col items-start gap-2 sm:items-end">
      <a
        href="/api/export/tickets"
        download="helix-ticket-report.xlsx"
        onClick={handleExportClick}
        className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white"
      >
        <Download className="h-4 w-4" />
        Export .xlsx
      </a>
      {message ? <p className="text-xs font-semibold text-fern">{message}</p> : null}
    </div>
  );
}
