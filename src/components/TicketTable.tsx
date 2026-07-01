import Link from "next/link";
import { tickets } from "@/lib/mockData";
import { Ticket } from "@/lib/types";
import { ConfidenceBadge, PriorityBadge, SlaBadge, StatusBadge } from "./Badge";

export function TicketTable({ rows = tickets }: { rows?: Ticket[] }) {
  return (
    <div className="overflow-hidden rounded-lg border border-line bg-white shadow-panel">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-line text-sm">
          <thead className="bg-mist text-left text-xs font-semibold uppercase text-moss">
            <tr>
              {["Customer", "Order Number", "Issue Category", "Priority", "Status", "Assigned Agent", "Last Updated", "SLA", "AI Confidence"].map((heading) => (
                <th key={heading} className="whitespace-nowrap px-4 py-3">
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((ticket) => (
              <tr key={ticket.id} className="hover:bg-slate-50">
                <td className="px-4 py-4">
                  <Link href={`/tickets/${ticket.id}`} className="font-semibold text-ink hover:text-fern">
                    {ticket.customer.name}
                  </Link>
                  <p className="text-xs text-moss">{ticket.subject}</p>
                </td>
                <td className="whitespace-nowrap px-4 py-4 font-medium text-ink">{ticket.order.orderNumber}</td>
                <td className="whitespace-nowrap px-4 py-4 text-moss">{ticket.issueCategory}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <PriorityBadge priority={ticket.priority} />
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <StatusBadge status={ticket.status} />
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-moss">{ticket.assignedAgent}</td>
                <td className="whitespace-nowrap px-4 py-4 text-moss">{ticket.lastUpdated}</td>
                <td className="whitespace-nowrap px-4 py-4">
                  <SlaBadge sla={ticket.sla} />
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <ConfidenceBadge score={ticket.aiConfidence} />
                </td>
              </tr>
            ))}
            {!rows.length ? (
              <tr>
                <td colSpan={9} className="px-4 py-10 text-center">
                  <p className="font-semibold text-ink">No tickets match that search.</p>
                  <p className="mt-1 text-sm text-moss">Try a customer name, order number, SKU, warehouse, supplier, issue, or agent.</p>
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
