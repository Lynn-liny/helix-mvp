import { MetricCard, Ticket } from "./types";

export const tickets: Ticket[] = [
  {
    id: "T-4821",
    customer: {
      name: "Elena Morris",
      email: "elena.morris@example.com",
      phone: "(201) 555-0198",
      location: "Montclair, NJ",
      ltv: "$2,840",
      orders: 7,
      priorTickets: 2,
      lastContact: "Asked about teak care kit; resolved with care guide.",
      segment: "Repeat outdoor dining customer"
    },
    channel: "Email",
    subject: "Chair arrived with a broken leg",
    originalMessage:
      "Hi team, my Harborview dining chair from order #4821 arrived yesterday and one of the chair legs is cracked through the bolt hole. We were planning to use the set this weekend, so this is really frustrating. I attached photos. Can you help quickly?",
    attachments: ["IMG_2041_cracked-leg.jpg", "IMG_2042_shipping-box.jpg"],
    order: {
      orderNumber: "#4821",
      shopifyOrderId: "gid://shopify/Order/4821",
      orderDate: "Jun 24, 2026",
      total: "$1,248.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "UPS Ground",
      trackingNumber: "1Z48H21NJ044",
      warehouse: "NJ",
      items: [
        {
          sku: "A123",
          name: "Harborview Patio Dining Chair",
          variant: "Natural teak / Linen cushion",
          quantity: 4,
          supplier: "Supplier C"
        }
      ]
    },
    issueCategory: "Damaged Product",
    sentiment: "Frustrated",
    priority: "High",
    status: "Open",
    assignedAgent: "Maya Chen",
    lastUpdated: "Today, 10:42 AM",
    sla: "At Risk",
    aiConfidence: 92,
    aiShortSummary: "Customer reports a cracked Harborview chair leg from Shopify order #4821.",
    aiDetailedSummary:
      "Elena received four Harborview Patio Dining Chairs from SKU A123. One leg is cracked through the bolt hole and photos were attached. The order was fulfilled from Warehouse NJ and the item supplier is Supplier C. Customer wants a fast fix before weekend use.",
    rootCauseHypothesis:
      "Likely transit or packing damage. Pattern detection shows damaged chair complaints are up 48%, concentrated in SKU A123 from Warehouse NJ and Supplier C.",
    suggestedResolution: "Ship one replacement chair leg for SKU A123, no return required. Ask warehouse to inspect current A123 packaging before the next outbound batch.",
    suggestedReply:
      "Hi Elena, I’m sorry the chair arrived that way, especially with your plans this weekend. We found your order #4821 and can ship a replacement leg for the Harborview chair right away. You do not need to return the damaged part. I’ll send the replacement request to our NJ warehouse today and follow up with tracking as soon as it is created.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 1, 2026",
    followUpState: "Waiting Warehouse",
    internalNotes: ["Photo shows crack through bolt hole; replacement part is enough.", "Policy allows no-return replacement for sub-$50 parts."],
    timeline: [
      { id: "ev-1", time: "10:18 AM", actor: "System", title: "Inbound email received", detail: "Conversation created from support@ mailbox." },
      { id: "ev-2", time: "10:19 AM", actor: "Helix AI", title: "Shopify order linked", detail: "Matched order #4821 by email and order number." },
      { id: "ev-3", time: "10:20 AM", actor: "Helix AI", title: "Classification completed", detail: "Damaged Product with 92% confidence." }
    ]
  },
  {
    id: "T-4817",
    customer: {
      name: "Marcus Bell",
      email: "marcus.bell@example.com",
      phone: "(973) 555-0142",
      location: "Hoboken, NJ",
      ltv: "$620",
      orders: 2,
      priorTickets: 1,
      lastContact: "Asked for delivery window on sectional order.",
      segment: "Recent patio set buyer"
    },
    channel: "SMS",
    subject: "Missing umbrella hardware",
    originalMessage: "The umbrella base came without the screw pack. Order 4817. Can someone send the missing hardware?",
    attachments: [],
    order: {
      orderNumber: "#4817",
      shopifyOrderId: "gid://shopify/Order/4817",
      orderDate: "Jun 22, 2026",
      total: "$389.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "FedEx",
      trackingNumber: "748201936512",
      warehouse: "PA",
      items: [{ sku: "U441", name: "Market Umbrella Base", variant: "Black steel", quantity: 1, supplier: "Supplier A" }]
    },
    issueCategory: "Missing Parts",
    sentiment: "Confused",
    priority: "Normal",
    status: "Waiting Warehouse",
    assignedAgent: "Leo Grant",
    lastUpdated: "Yesterday, 4:12 PM",
    sla: "On Track",
    aiConfidence: 86,
    aiShortSummary: "Customer is missing the screw pack for umbrella base order #4817.",
    aiDetailedSummary: "Marcus received the umbrella base but the hardware pack was not included. Order is paid and fulfilled from PA warehouse.",
    rootCauseHypothesis: "Single missing hardware case; no current SKU-level spike.",
    suggestedResolution: "Ship replacement hardware pack U441-HW, no return required.",
    suggestedReply: "Thanks for flagging this. We can send the missing screw pack for order #4817 at no cost and you do not need to return anything.",
    approvalStatus: "Approved",
    followUpRequired: true,
    followUpDate: "Jun 30, 2026",
    followUpState: "Waiting Tracking",
    internalNotes: ["Warehouse task created yesterday."],
    timeline: [
      { id: "ev-4", time: "Yesterday, 2:47 PM", actor: "Helix AI", title: "Draft approved", detail: "Leo approved reply without edits." },
      { id: "ev-5", time: "Yesterday, 4:12 PM", actor: "Warehouse", title: "Part picked", detail: "Waiting for tracking scan." }
    ]
  },
  {
    id: "T-4809",
    customer: {
      name: "Priya Shah",
      email: "priya.shah@example.com",
      phone: "(646) 555-0182",
      location: "Brooklyn, NY",
      ltv: "$1,110",
      orders: 4,
      priorTickets: 0,
      lastContact: "No prior support history.",
      segment: "Urban balcony customer"
    },
    channel: "Email",
    subject: "Cushion color looks wrong",
    originalMessage: "I ordered the slate cushions, but these look closer to blue. Is this the right item?",
    attachments: ["cushion-color.jpg"],
    order: {
      orderNumber: "#4809",
      shopifyOrderId: "gid://shopify/Order/4809",
      orderDate: "Jun 20, 2026",
      total: "$228.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "UPS Ground",
      trackingNumber: "1Z4809NY673",
      warehouse: "NJ",
      items: [{ sku: "C778", name: "Weatherproof Seat Cushion Pair", variant: "Slate", quantity: 2, supplier: "Supplier B" }]
    },
    issueCategory: "Wrong Item",
    sentiment: "Confused",
    priority: "Normal",
    status: "Open",
    assignedAgent: "Maya Chen",
    lastUpdated: "Today, 9:05 AM",
    sla: "On Track",
    aiConfidence: 74,
    aiShortSummary: "Customer believes slate cushions may be the wrong color.",
    aiDetailedSummary: "Customer received C778 slate cushions but says the actual color appears blue. Attachment should be checked against product photos and warehouse pick record.",
    rootCauseHypothesis: "Possible lighting/photo mismatch or wrong variant pick; not enough cases for a pattern.",
    suggestedResolution: "Ask for label photo and compare SKU/variant before offering exchange.",
    suggestedReply: "Thanks for sending the photo. Could you also send a quick picture of the label on the cushion packaging? I’ll compare it with your order and make this right.",
    approvalStatus: "Pending Review",
    followUpRequired: false,
    followUpDate: "",
    followUpState: "Needs Customer Info",
    internalNotes: ["Check pick photo if label confirms slate."],
    timeline: [{ id: "ev-6", time: "Today, 9:05 AM", actor: "Helix AI", title: "Manual check recommended", detail: "Confidence below high-trust threshold due to color ambiguity." }]
  }
];

export const managerMetrics: MetricCard[] = [
  { label: "Open tickets", value: "31", helper: "8 need action today", tone: "neutral" },
  { label: "SLA at risk", value: "6", helper: "2 fewer than yesterday", tone: "amber" },
  { label: "Avg response time", value: "38m", helper: "12m faster week over week", tone: "green" },
  { label: "Overdue follow-ups", value: "4", helper: "Warehouse queue is the driver", tone: "red" }
];

export const categoryBreakdown = [
  { label: "Damaged Product", value: 42 },
  { label: "Missing Parts", value: 24 },
  { label: "Shipping", value: 18 },
  { label: "Wrong Item", value: 9 },
  { label: "Assembly", value: 7 }
];

export const affectedProducts = [
  { name: "Harborview Patio Dining Chair", sku: "A123", tickets: 27, delta: "+48%" },
  { name: "Market Umbrella Base", sku: "U441", tickets: 11, delta: "+8%" },
  { name: "Weatherproof Seat Cushion Pair", sku: "C778", tickets: 7, delta: "-3%" }
];

export const warehousePatterns = [
  { warehouse: "NJ", tickets: 35, signal: "83% of damaged chair complaints" },
  { warehouse: "PA", tickets: 14, signal: "Hardware misses concentrated in umbrella base" },
  { warehouse: "CA", tickets: 8, signal: "No current anomaly" }
];

export const supplierPatterns = [
  { supplier: "Supplier C", tickets: 29, signal: "A123 chair leg damage spike" },
  { supplier: "Supplier A", tickets: 12, signal: "Umbrella hardware pack misses" },
  { supplier: "Supplier B", tickets: 6, signal: "Normal range" }
];

// Future integration point: replace this file with reads from Shopify MCP, email/SMS MCPs,
// and persisted AI outputs from the Helix orchestration service.
