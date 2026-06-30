import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/AppShell";
import { ApprovalBadge, ConfidenceBadge, PriorityBadge, SlaBadge } from "@/components/Badge";
import { Panel, PanelBody, PanelHeader } from "@/components/Panel";
import { SuggestedReplyEditor } from "@/components/SuggestedReplyEditor";
import { tickets } from "@/lib/mockData";
import { ArrowLeft, ClipboardList, Package, Paperclip, ShoppingBag, UserRound } from "lucide-react";

export default function TicketDetailPage({ params }: { params: { id: string } }) {
  const ticket = tickets.find((item) => item.id === params.id);
  if (!ticket) notFound();

  return (
    <AppShell>
      <div className="mb-5">
        <Link href="/" className="mb-3 inline-flex items-center gap-2 text-sm font-semibold text-moss hover:text-fern">
          <ArrowLeft className="h-4 w-4" />
          Back to inbox
        </Link>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-clay">{ticket.id} / {ticket.channel}</p>
            <h1 className="mt-1 text-3xl font-bold text-ink">{ticket.subject}</h1>
            <p className="mt-2 text-sm text-moss">{ticket.customer.name} · Shopify order {ticket.order.orderNumber} · {ticket.assignedAgent}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <PriorityBadge priority={ticket.priority} />
            <SlaBadge sla={ticket.sla} />
            <ConfidenceBadge score={ticket.aiConfidence} />
            <ApprovalBadge status={ticket.approvalStatus} />
          </div>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-5">
          <Panel>
            <PanelHeader title="Original customer message" eyebrow="Email / SMS" action={<Paperclip className="h-4 w-4 text-moss" />} />
            <PanelBody>
              <p className="rounded-lg border border-line bg-mist p-4 text-sm leading-7 text-ink">{ticket.originalMessage}</p>
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase text-moss">Attachments</p>
                <div className="flex flex-wrap gap-2">
                  {ticket.attachments.length ? ticket.attachments.map((file) => <span key={file} className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-moss">{file}</span>) : <span className="text-sm text-moss">No attachments</span>}
                </div>
              </div>
            </PanelBody>
          </Panel>

          <div className="grid gap-5 lg:grid-cols-2">
            <Panel>
              <PanelHeader title="Customer context" eyebrow="History" action={<UserRound className="h-4 w-4 text-moss" />} />
              <PanelBody className="space-y-3 text-sm">
                <Row label="Segment" value={ticket.customer.segment} />
                <Row label="Location" value={ticket.customer.location} />
                <Row label="Lifetime value" value={ticket.customer.ltv} />
                <Row label="Orders" value={`${ticket.customer.orders}`} />
                <Row label="Prior tickets" value={`${ticket.customer.priorTickets}`} />
                <p className="rounded-lg bg-mist p-3 leading-6 text-moss">{ticket.customer.lastContact}</p>
              </PanelBody>
            </Panel>
            <Panel>
              <PanelHeader title="Shopify order" eyebrow="Linked live context" action={<ShoppingBag className="h-4 w-4 text-moss" />} />
              <PanelBody className="space-y-3 text-sm">
                <Row label="Order" value={ticket.order.orderNumber} />
                <Row label="Total" value={ticket.order.total} />
                <Row label="Payment" value={ticket.order.financialStatus} />
                <Row label="Fulfillment" value={`${ticket.order.fulfillmentStatus} / ${ticket.order.warehouse}`} />
                <Row label="Tracking" value={`${ticket.order.carrier} ${ticket.order.trackingNumber}`} />
                {ticket.order.items.map((item) => (
                  <div key={item.sku} className="rounded-lg border border-line p-3">
                    <p className="font-semibold text-ink">{item.name}</p>
                    <p className="mt-1 text-moss">SKU {item.sku} · {item.variant} · Supplier {item.supplier}</p>
                  </div>
                ))}
              </PanelBody>
            </Panel>
          </div>

          <Panel>
            <PanelHeader title="Suggested reply" eyebrow="Human approval required" />
            <PanelBody>
              <SuggestedReplyEditor ticket={ticket} />
            </PanelBody>
          </Panel>
        </div>

        <div className="space-y-5">
          <Panel>
            <PanelHeader title="AI summary" eyebrow="Structured understanding" action={<ClipboardList className="h-4 w-4 text-moss" />} />
            <PanelBody className="space-y-4">
              <div>
                <p className="text-xs font-semibold uppercase text-moss">Short summary</p>
                <p className="mt-1 text-sm leading-6 text-ink">{ticket.aiShortSummary}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase text-moss">Detailed summary</p>
                <p className="mt-1 text-sm leading-6 text-ink">{ticket.aiDetailedSummary}</p>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <Mini label="Issue category" value={ticket.issueCategory} />
                <Mini label="Sentiment" value={ticket.sentiment} />
              </div>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Suggested resolution" eyebrow="Policy + precedent" action={<Package className="h-4 w-4 text-moss" />} />
            <PanelBody className="space-y-4">
              <p className="text-sm leading-6 text-ink">{ticket.suggestedResolution}</p>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-4">
                <p className="text-xs font-semibold uppercase text-amber-700">Root cause hypothesis</p>
                <p className="mt-2 text-sm leading-6 text-amber-800">{ticket.rootCauseHypothesis}</p>
              </div>
            </PanelBody>
          </Panel>
          <Panel>
            <PanelHeader title="Follow-up tracker" eyebrow={ticket.followUpState} />
            <PanelBody>
              <div className="rounded-lg border border-line bg-mist p-4 text-sm">
                <Row label="Required" value={ticket.followUpRequired ? "Yes" : "No"} />
                <Row label="Due date" value={ticket.followUpDate || "Not scheduled"} />
                <Row label="Next owner" value={ticket.followUpState.includes("Warehouse") ? "Warehouse NJ" : ticket.assignedAgent} />
              </div>
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase text-moss">Internal notes</p>
                <ul className="space-y-2">
                  {ticket.internalNotes.map((note) => <li key={note} className="rounded-lg bg-yellow-50 p-3 text-sm leading-6 text-yellow-900">{note}</li>)}
                </ul>
              </div>
            </PanelBody>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-2 last:border-b-0">
      <span className="text-moss">{label}</span>
      <span className="text-right font-semibold text-ink">{value}</span>
    </div>
  );
}

function Mini({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-mist p-3">
      <p className="text-xs font-semibold uppercase text-moss">{label}</p>
      <p className="mt-1 font-semibold text-ink">{value}</p>
    </div>
  );
}
