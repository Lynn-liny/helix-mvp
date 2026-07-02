import * as XLSX from "xlsx";
import { tickets } from "@/lib/mockData";
import { buildTicketExportColumnWidths, buildTicketExportRows } from "@/lib/exportRows";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const selectedFields = url.searchParams.get("fields")?.split(",").filter(Boolean);

  const worksheet = XLSX.utils.json_to_sheet(buildTicketExportRows(tickets, selectedFields));
  worksheet["!cols"] = buildTicketExportColumnWidths(selectedFields);

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Helix Tickets");

  const workbookBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "buffer" });

  return new Response(workbookBuffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="helix-ticket-report.xlsx"',
      "Cache-Control": "no-store"
    }
  });
}
