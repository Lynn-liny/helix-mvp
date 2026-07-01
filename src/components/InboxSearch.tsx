"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { tickets } from "@/lib/mockData";
import { Ticket } from "@/lib/types";
import { TicketTable } from "./TicketTable";

function searchableText(ticket: Ticket) {
  return [
    ticket.id,
    ticket.customer.name,
    ticket.customer.email,
    ticket.customer.phone,
    ticket.customer.location,
    ticket.customer.segment,
    ticket.channel,
    ticket.subject,
    ticket.originalMessage,
    ticket.order.orderNumber,
    ticket.order.warehouse,
    ticket.issueCategory,
    ticket.priority,
    ticket.status,
    ticket.assignedAgent,
    ticket.sla,
    ticket.sentiment,
    ticket.aiShortSummary,
    ticket.aiDetailedSummary,
    ticket.rootCauseHypothesis,
    ticket.suggestedResolution,
    ticket.followUpState,
    ...ticket.attachments,
    ...ticket.order.items.flatMap((item) => [item.sku, item.name, item.variant, item.supplier])
  ]
    .join(" ")
    .toLowerCase();
}

export function InboxSearch() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const filteredTickets = useMemo(() => {
    if (!normalizedQuery) return tickets;
    return tickets.filter((ticket) => searchableText(ticket).includes(normalizedQuery));
  }, [normalizedQuery]);

  return (
    <>
      <div className="mb-4 flex flex-col gap-3 rounded-lg border border-line bg-white p-3 shadow-panel sm:flex-row">
        <label className="flex flex-1 items-center gap-2 rounded-lg border border-line px-3 py-2 focus-within:ring-2 focus-within:ring-fern focus-within:ring-offset-2">
          <Search className="h-4 w-4 text-moss" />
          <span className="sr-only">Search tickets</span>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search customer, order, SKU, warehouse, supplier, or issue"
            className="w-full border-0 bg-transparent text-sm text-ink placeholder:text-moss focus:outline-none"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="focus-ring rounded-md p-1 text-moss hover:bg-mist hover:text-ink"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </label>
        <button className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2 text-sm font-semibold text-ink">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </button>
      </div>
      <div className="mb-3 flex items-center justify-between text-sm text-moss">
        <span>
          Showing <strong className="text-ink">{filteredTickets.length}</strong> of <strong className="text-ink">{tickets.length}</strong> tickets
        </span>
        {normalizedQuery ? <span>Search: {query}</span> : null}
      </div>
      <TicketTable rows={filteredTickets} />
    </>
  );
}
