"use client";

import * as XLSX from "xlsx";
import { Ticket } from "./types";

export function exportTicketsToWorkbook(tickets: Ticket[]) {
  const rows = tickets.map((ticket) => ({
    "Ticket ID": ticket.id,
    "Customer Name": ticket.customer.name,
    "Order Number": ticket.order.orderNumber,
    Channel: ticket.channel,
    "Issue Category": ticket.issueCategory,
    "AI Summary": ticket.aiShortSummary,
    Priority: ticket.priority,
    Status: ticket.status,
    "Suggested Resolution": ticket.suggestedResolution,
    "Suggested Reply": ticket.suggestedReply,
    "Approval Status": ticket.approvalStatus,
    "Follow-up Required": ticket.followUpRequired ? "Yes" : "No",
    "Follow-up Date": ticket.followUpDate,
    "Assigned Agent": ticket.assignedAgent,
    "Last Updated": ticket.lastUpdated
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet["!cols"] = [
    { wch: 12 },
    { wch: 22 },
    { wch: 14 },
    { wch: 10 },
    { wch: 18 },
    { wch: 48 },
    { wch: 12 },
    { wch: 18 },
    { wch: 54 },
    { wch: 72 },
    { wch: 20 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 },
    { wch: 18 }
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Helix Tickets");
  XLSX.writeFile(workbook, "helix-ticket-report.xlsx");
}
