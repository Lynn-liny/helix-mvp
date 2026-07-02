export type Channel = "Email" | "SMS";
export type TicketStatus = "Open" | "Waiting Warehouse" | "Waiting Customer" | "Solved" | "Closed";
export type Priority = "Low" | "Normal" | "High" | "Urgent";
export type ApprovalStatus = "Pending Review" | "Approved" | "Edited + Approved" | "Rejected";
export type Sentiment = "Calm" | "Confused" | "Frustrated" | "Angry";

export type TimelineEvent = {
  id: string;
  time: string;
  actor: string;
  title: string;
  detail: string;
};

export type ShopifyOrder = {
  orderNumber: string;
  shopifyOrderId: string;
  orderDate: string;
  total: string;
  financialStatus: string;
  fulfillmentStatus: string;
  carrier: string;
  trackingNumber: string;
  warehouse: string;
  items: Array<{
    sku: string;
    name: string;
    variant: string;
    quantity: number;
    supplier: string;
  }>;
};

export type Customer = {
  name: string;
  email: string;
  phone: string;
  location: string;
  ltv: string;
  orders: number;
  priorTickets: number;
  lastContact: string;
  segment: string;
};

export type Ticket = {
  id: string;
  customer: Customer;
  channel: Channel;
  subject: string;
  originalMessage: string;
  translatedMessage: string;
  attachments: string[];
  order: ShopifyOrder;
  issueCategory: string;
  sentiment: Sentiment;
  priority: Priority;
  status: TicketStatus;
  assignedAgent: string;
  lastUpdated: string;
  sla: "On Track" | "At Risk" | "Breached";
  aiConfidence: number;
  aiShortSummary: string;
  aiDetailedSummary: string;
  rootCauseHypothesis: string;
  suggestedResolution: string;
  suggestedReply: string;
  approvalStatus: ApprovalStatus;
  followUpRequired: boolean;
  followUpDate: string;
  followUpState: string;
  internalNotes: string[];
  timeline: TimelineEvent[];
};

export type MetricCard = {
  label: string;
  value: string;
  helper: string;
  tone: "green" | "amber" | "red" | "neutral";
};
