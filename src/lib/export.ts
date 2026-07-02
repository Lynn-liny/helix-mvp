"use client";

import * as XLSX from "xlsx";
import { buildTicketExportColumnWidths, buildTicketExportRows } from "./exportRows";
import { Ticket } from "./types";

export function exportTicketsToWorkbook(tickets: Ticket[], selectedFields?: string[]) {
  const rows = buildTicketExportRows(tickets, selectedFields);

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet["!cols"] = buildTicketExportColumnWidths(selectedFields);

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Helix Tickets");
  const workbookBytes = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
  const blob = new Blob([workbookBytes], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = "helix-ticket-report.xlsx";
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);

  return rows.length;
}
