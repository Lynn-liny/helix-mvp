"use client";

import { Download } from "lucide-react";
import { tickets } from "@/lib/mockData";
import { exportTicketsToWorkbook } from "@/lib/export";

export function ExportButton() {
  return (
    <button onClick={() => exportTicketsToWorkbook(tickets)} className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white">
      <Download className="h-4 w-4" />
      Export .xlsx
    </button>
  );
}
