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
    translatedMessage:
      "你好，我订单 #4821 的 Harborview 餐椅昨天到了，其中一条椅腿在螺丝孔位置裂开了。我们本来打算这个周末使用整套餐椅，所以这真的很让人沮丧。我已经附上照片。可以尽快帮我处理吗？",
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
    translatedMessage: "伞座寄来时没有螺丝包。订单 4817。能否帮我寄出缺少的五金配件？",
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
    translatedMessage: "我订的是 slate 灰色坐垫，但收到的看起来更像蓝色。这是正确的商品吗？",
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
  },
  {
    id: "SMS-8100",
    customer: {
      name: "Lisa Mahaney",
      email: "lisa.mahaney@example.com",
      phone: "+1 (617) ***-3843",
      location: "Boston, MA",
      ltv: "$1,780",
      orders: 3,
      priorTickets: 1,
      lastContact: "Asked whether older chair design was still available.",
      segment: "Multi-chair outdoor seating customer"
    },
    channel: "SMS",
    subject: "Adirondack chairs do not match online photos",
    originalMessage:
      "Hi there, this is Lisa Mahaney. This order is related to ORDER #PKUS8100. I ordered 6 Adirondack chairs. They are NOT what is pictured online. The chairs are a different construction on the back and are not supportive at all. We feel like we are leaning very far back and would like the chairs replaced.",
    translatedMessage:
      "你好，我是 Lisa Mahaney。这个问题和订单 #PKUS8100 有关。我订了 6 把 Adirondack 椅子。它们和网站图片上的完全不一样。椅背结构不同，而且完全没有支撑感。我们坐上去感觉身体向后倾得很厉害，希望更换这些椅子。",
    attachments: ["sms-video-chair-angle.mov", "sms-photo-blue-chair.jpg"],
    order: {
      orderNumber: "#PKUS8100",
      shopifyOrderId: "gid://shopify/Order/PKUS8100",
      orderDate: "May 18, 2026",
      total: "$1,794.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "FedEx",
      trackingNumber: "PK8100MA248",
      warehouse: "NJ",
      items: [{ sku: "ADK-BLUE-6", name: "Patio Kingdom Adirondack Chair", variant: "Blue / 6-pack", quantity: 6, supplier: "Supplier C" }]
    },
    issueCategory: "Product Mismatch",
    sentiment: "Frustrated",
    priority: "High",
    status: "Open",
    assignedAgent: "Maya Chen",
    lastUpdated: "Today, 11:18 AM",
    sla: "At Risk",
    aiConfidence: 91,
    aiShortSummary: "Customer says six Adirondack chairs differ from the website photos and lack back support.",
    aiDetailedSummary:
      "Lisa references order #PKUS8100 and says all six Adirondack chairs have a different back construction than shown online. Customer reports the chairs lean too far back, feel unsafe, and wants replacement chairs.",
    rootCauseHypothesis: "Possible old/new product version mismatch or website imagery not matching current construction. Similar chair-design complaints appear across SMS threads.",
    suggestedResolution: "Offer available previous-design replacement chairs if inventory exists; otherwise escalate to manager for replacement or partial refund options.",
    suggestedReply:
      "Hi Lisa, thank you for explaining the issue and sending the photos. I’m sorry the chairs do not match what you expected from the website. I’m checking whether we have the previous back-support design available and will come back with replacement options for all six chairs before we ask you to take any next steps.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 2, 2026",
    followUpState: "Checking Replacement Inventory",
    internalNotes: ["Check old-design inventory before replying.", "Potential website/product content mismatch should be flagged to ecommerce team."],
    timeline: [
      { id: "sms-8100-1", time: "Today, 11:10 AM", actor: "SMS", title: "Inbound SMS received", detail: "Customer sent order number, complaint text, and chair media." },
      { id: "sms-8100-2", time: "Today, 11:12 AM", actor: "Helix AI", title: "Product mismatch detected", detail: "Classified as Product Mismatch with 91% confidence." }
    ]
  },
  {
    id: "SMS-7701",
    customer: {
      name: "Matt Reynolds",
      email: "matt.reynolds@example.com",
      phone: "+1 (419) ***-0005",
      location: "Toledo, OH",
      ltv: "$940",
      orders: 2,
      priorTickets: 2,
      lastContact: "Sent chair assembly photos with circled screw failures.",
      segment: "Repeat Adirondack chair buyer"
    },
    channel: "SMS",
    subject: "Refund request after chairs fall apart",
    originalMessage:
      "Order #PKUS7701. I would like to request a refund. We have only been able to use this 2 or 3 times. We assembled everything correctly, and the chairs are all falling apart from just sitting in them. The screws are not holding and strip the material. I tried to reassemble, but there is nothing left for the screw to grip.",
    translatedMessage:
      "订单 #PKUS7701。我想申请退款。我们只使用了 2 或 3 次。我们都是正确组装的，但这些椅子只是坐上去就开始散架。螺丝固定不住，还把材料拧坏了。我尝试重新组装，但螺丝已经没有可以咬合的地方了。",
    attachments: ["sms-photo-chair-screws-circled-1.jpg", "sms-photo-chair-screws-circled-2.jpg"],
    order: {
      orderNumber: "#PKUS7701",
      shopifyOrderId: "gid://shopify/Order/PKUS7701",
      orderDate: "Jun 3, 2026",
      total: "$598.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "UPS Ground",
      trackingNumber: "PK7701OH553",
      warehouse: "NJ",
      items: [{ sku: "ADK-BRN-2", name: "Patio Kingdom Adirondack Chair", variant: "Brown / 2-pack", quantity: 2, supplier: "Supplier C" }]
    },
    issueCategory: "Product Quality",
    sentiment: "Angry",
    priority: "Urgent",
    status: "Open",
    assignedAgent: "Maya Chen",
    lastUpdated: "Today, 11:36 AM",
    sla: "Breached",
    aiConfidence: 94,
    aiShortSummary: "Customer requests refund because Adirondack chairs are falling apart after 2-3 uses.",
    aiDetailedSummary:
      "Customer reports screws do not hold, material is stripped, and chairs cannot be reassembled. Photos show circled failure points. The tone is escalated and the customer requests a refund rather than more troubleshooting.",
    rootCauseHypothesis: "Likely material fastener failure on Adirondack chair SKU family from Supplier C. Multiple SMS threads mention loose screws, stripped material, wobbling, and collapse risk.",
    suggestedResolution: "Escalate to manager; offer refund or replacement without requiring customer to troubleshoot again. Flag Supplier C QA review for fastener/material hold strength.",
    suggestedReply:
      "Hi Matt, I’m sorry this has become so frustrating. Based on your photos and the issue you described, we should not ask you to keep reassembling the chairs. I’m escalating this for a refund/replacement review now and will update you with the next step today.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 2, 2026",
    followUpState: "Manager Review",
    internalNotes: ["High escalation risk; avoid restocking fee language.", "Photos support product-quality claim."],
    timeline: [
      { id: "sms-7701-1", time: "Today, 11:36 AM", actor: "SMS", title: "Refund request received", detail: "Customer reports chairs falling apart after limited use." },
      { id: "sms-7701-2", time: "Today, 11:37 AM", actor: "Helix AI", title: "Urgent quality complaint", detail: "Classified as Product Quality with 94% confidence and breached SLA risk." }
    ]
  },
  {
    id: "SMS-7391",
    customer: {
      name: "Gary Wilson",
      email: "gary.wilson@example.com",
      phone: "+1 (646) ***-0931",
      location: "New York, NY",
      ltv: "$720",
      orders: 1,
      priorTickets: 0,
      lastContact: "No prior support history.",
      segment: "First-time chair customer"
    },
    channel: "SMS",
    subject: "Chair collapsed and almost caused injury",
    originalMessage:
      "I bought two Adirondack chairs from you recently, end of April. I was sitting on the chair today and it collapsed on me and almost caused me injury. I would like to have these replaced. ORDER #PKUS7391. You can see how the material broke.",
    translatedMessage:
      "我最近在四月底从你们这里买了两把 Adirondack 椅子。今天我坐在椅子上时，它突然塌了，差点让我受伤。我希望更换这些椅子。订单 #PKUS7391。你们可以看到材料是怎么断裂的。",
    attachments: ["sms-photo-collapsed-chair.jpg"],
    order: {
      orderNumber: "#PKUS7391",
      shopifyOrderId: "gid://shopify/Order/PKUS7391",
      orderDate: "Apr 29, 2026",
      total: "$598.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "UPS Ground",
      trackingNumber: "PK7391NY442",
      warehouse: "NJ",
      items: [{ sku: "ADK-GRY-2", name: "Patio Kingdom Adirondack Chair", variant: "Gray / 2-pack", quantity: 2, supplier: "Supplier C" }]
    },
    issueCategory: "Safety Risk",
    sentiment: "Angry",
    priority: "Urgent",
    status: "Open",
    assignedAgent: "Nina Patel",
    lastUpdated: "Today, 10:04 AM",
    sla: "At Risk",
    aiConfidence: 96,
    aiShortSummary: "Customer reports an Adirondack chair collapsed while in use and requests replacement.",
    aiDetailedSummary:
      "Customer bought two Adirondack chairs and says one collapsed while they were sitting in it, almost causing injury. Photo evidence shows material breakage. Order #PKUS7391 is linked to Supplier C and Warehouse NJ.",
    rootCauseHypothesis: "Safety-related material failure may be connected to the same Adirondack chair fastener/material issue cluster.",
    suggestedResolution: "Treat as safety escalation. Offer replacement or refund, request no further use of affected chair, and route photos to product QA.",
    suggestedReply:
      "Hi Gary, I’m very sorry this happened. Please stop using the affected chair for now. I’ve linked your order #PKUS7391 and am escalating this as a safety-related product issue. We can arrange a replacement or refund review and I’ll follow up with the next step today.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 2, 2026",
    followUpState: "Safety Escalation",
    internalNotes: ["Safety language required.", "Route to QA and manager before closing."],
    timeline: [
      { id: "sms-7391-1", time: "Today, 9:48 AM", actor: "SMS", title: "Safety complaint received", detail: "Customer says chair collapsed during use." },
      { id: "sms-7391-2", time: "Today, 9:50 AM", actor: "Helix AI", title: "Safety escalation created", detail: "Priority set to Urgent with 96% confidence." }
    ]
  },
  {
    id: "SMS-12649",
    customer: {
      name: "Anwar Hanhan",
      email: "anwarhanhan1@hotmail.com",
      phone: "+1 (650) ***-2624",
      location: "San Bruno, CA",
      ltv: "$1,499",
      orders: 1,
      priorTickets: 1,
      lastContact: "Sent Costco order screenshot and requested missing L1 part.",
      segment: "Pergola customer"
    },
    channel: "SMS",
    subject: "Missing L1 pergola part",
    originalMessage:
      "Hi there. I purchased this pergola from Costco and found out there is some missing parts. Part L1 was missing. Please send the L1 part to the address provided. Order #PKUS12649.",
    translatedMessage:
      "你好。我从 Costco 购买了这个 pergola，发现有一些零件缺失。缺少的是 L1 零件。请把 L1 零件寄到我提供的地址。订单 #PKUS12649。",
    attachments: ["sms-screenshot-costco-order.jpg"],
    order: {
      orderNumber: "#PKUS12649",
      shopifyOrderId: "gid://shopify/Order/PKUS12649",
      orderDate: "Jun 17, 2026",
      total: "$1,499.99",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "LTL Freight",
      trackingNumber: "PK12649CA118",
      warehouse: "CA",
      items: [{ sku: "PER-LUX-12", name: "Luxury Louvered Pergola", variant: "12x10 / Charcoal", quantity: 1, supplier: "Supplier D" }]
    },
    issueCategory: "Missing Parts",
    sentiment: "Calm",
    priority: "Normal",
    status: "Waiting Warehouse",
    assignedAgent: "Leo Grant",
    lastUpdated: "Yesterday, 11:34 AM",
    sla: "On Track",
    aiConfidence: 89,
    aiShortSummary: "Customer is missing L1 part from pergola order #PKUS12649.",
    aiDetailedSummary:
      "Customer purchased a pergola and reports part L1 is missing. They provided the order confirmation and shipping address in SMS. Prior agent reply already registered the replacement request.",
    rootCauseHypothesis: "Likely kit packing miss. Similar L1/H1 missing-part requests suggest parts-pick validation may need review.",
    suggestedResolution: "Ship replacement L1 part to verified address, no return required, and send tracking when processed.",
    suggestedReply:
      "Hi Anwar, thank you for sending the order details. We’ve registered your replacement request for Part L1 and will ship it to the address you provided. I’ll update you with tracking once the shipment is processed.",
    approvalStatus: "Approved",
    followUpRequired: true,
    followUpDate: "Jul 1, 2026",
    followUpState: "Waiting Tracking",
    internalNotes: ["Address captured in original SMS but hidden from demo UI.", "No return required for missing part."],
    timeline: [
      { id: "sms-12649-1", time: "Yesterday, 11:20 AM", actor: "SMS", title: "Missing part request received", detail: "Customer requested Part L1 for pergola." },
      { id: "sms-12649-2", time: "Yesterday, 11:34 AM", actor: "Agent", title: "Replacement registered", detail: "Part L1 shipment requested." }
    ]
  },
  {
    id: "SMS-REFUND-317",
    customer: {
      name: "Rebecca Lane",
      email: "rebecca.lane@example.com",
      phone: "+1 (317) ***-0188",
      location: "Indianapolis, IN",
      ltv: "$1,220",
      orders: 3,
      priorTickets: 3,
      lastContact: "Customer followed up repeatedly about refund visibility.",
      segment: "Escalated refund customer"
    },
    channel: "SMS",
    subject: "Refund still not visible after six days",
    originalMessage:
      "Still not seeing the credit/refund on any of our cards. Can you please give me the last 4 digits of the card you sent the refund to? You said it would take 2 business days and it has been 6 days now. This process is taking a long time and I need to wrap this up.",
    translatedMessage:
      "我们所有卡上都还没有看到退款入账。你能告诉我退款退到哪张卡的后四位吗？你们说需要 2 个工作日，但现在已经 6 天了。这个流程拖得太久了，我需要把这件事解决掉。",
    attachments: [],
    order: {
      orderNumber: "Amazon Return Case",
      shopifyOrderId: "external://amazon/refund-317",
      orderDate: "Jun 12, 2026",
      total: "$319.00",
      financialStatus: "Refunded",
      fulfillmentStatus: "Return Requested",
      carrier: "Amazon",
      trackingNumber: "AMZ-RETURN-PENDING",
      warehouse: "PA",
      items: [{ sku: "UMB-9FT-TAN", name: "Outdoor Patio Umbrella", variant: "Tan / 9 ft", quantity: 1, supplier: "Supplier A" }]
    },
    issueCategory: "Refund Status",
    sentiment: "Angry",
    priority: "Urgent",
    status: "Open",
    assignedAgent: "Nina Patel",
    lastUpdated: "Today, 2:52 PM",
    sla: "Breached",
    aiConfidence: 93,
    aiShortSummary: "Customer is frustrated that a promised refund is not visible after six days.",
    aiDetailedSummary:
      "Customer says the refund was promised within two business days but still is not visible. They also received conflicting instructions about whether to keep or return the umbrella. They ask where the refund is and how to return the item if needed.",
    rootCauseHypothesis: "Refund communication inconsistency and unclear return ownership. Risk is service-process driven, not product-quality driven.",
    suggestedResolution: "Verify refund processor status, provide safe payment confirmation language, clarify whether return is required, and escalate due to repeated delay.",
    suggestedReply:
      "Hi Rebecca, I’m sorry this has taken longer than expected. I’m checking the refund transaction status and the return requirement now so we can give you one clear answer. For security, I won’t ask you to send full card details, but I can confirm the refund status and next step as soon as finance verifies it.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 2, 2026",
    followUpState: "Finance Verification",
    internalNotes: ["Do not request full payment card info.", "Escalate to finance and manager due to repeated missed expectation."],
    timeline: [
      { id: "sms-refund-1", time: "Today, 2:52 PM", actor: "SMS", title: "Refund escalation received", detail: "Customer reports no refund after six days." },
      { id: "sms-refund-2", time: "Today, 2:54 PM", actor: "Helix AI", title: "Finance verification suggested", detail: "Detected high frustration and policy-sensitive card language." }
    ]
  },
  {
    id: "SMS-TABLE-804",
    customer: {
      name: "Tanya Brooks",
      email: "tanya.brooks@example.com",
      phone: "+1 (804) ***-8744",
      location: "Richmond, VA",
      ltv: "$860",
      orders: 2,
      priorTickets: 0,
      lastContact: "Sent photos of damaged table and torn packaging.",
      segment: "Outdoor dining customer"
    },
    channel: "SMS",
    subject: "Damaged table photos sent",
    originalMessage: "These are the pictures of the damaged table.",
    translatedMessage: "这些是损坏桌子的照片。",
    attachments: ["sms-photo-damaged-table-1.jpg", "sms-photo-damaged-table-2.jpg"],
    order: {
      orderNumber: "#PKUS8744",
      shopifyOrderId: "gid://shopify/Order/PKUS8744",
      orderDate: "Jun 19, 2026",
      total: "$749.00",
      financialStatus: "Paid",
      fulfillmentStatus: "Fulfilled",
      carrier: "UPS Ground",
      trackingNumber: "PK8744VA629",
      warehouse: "NJ",
      items: [{ sku: "TBL-WHT-6", name: "Outdoor Dining Table", variant: "White / 6-seat", quantity: 1, supplier: "Supplier C" }]
    },
    issueCategory: "Damaged Product",
    sentiment: "Frustrated",
    priority: "High",
    status: "Open",
    assignedAgent: "Maya Chen",
    lastUpdated: "Today, 11:52 AM",
    sla: "At Risk",
    aiConfidence: 88,
    aiShortSummary: "Customer sent photos showing a damaged outdoor table and packaging.",
    aiDetailedSummary:
      "SMS includes photos of a white table with broken pieces and visibly torn packaging. Order is linked to Warehouse NJ and Supplier C. Customer likely needs replacement or refund options.",
    rootCauseHypothesis: "Likely transit damage or insufficient packaging protection for table corners.",
    suggestedResolution: "Offer replacement table or replacement panel if part is separable; no return until carrier claim and warehouse review are complete.",
    suggestedReply:
      "Hi Tanya, thank you for sending the photos. I’m sorry the table arrived damaged. We can use these photos to open a damage claim and arrange the fastest replacement option. You do not need to discard anything yet; I’ll confirm the next step after our warehouse reviews the photos.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 2, 2026",
    followUpState: "Damage Claim Review",
    internalNotes: ["Photos show packaging damage; carrier claim likely.", "Check if replacement tabletop/panel is available."],
    timeline: [
      { id: "sms-table-1", time: "Today, 11:52 AM", actor: "SMS", title: "Damage photos received", detail: "Customer sent multiple photos of table and packaging damage." },
      { id: "sms-table-2", time: "Today, 11:53 AM", actor: "Helix AI", title: "Damage claim recommended", detail: "Suggested carrier claim plus replacement path." }
    ]
  },
  {
    id: "SMS-6738",
    customer: {
      name: "Rhonda Morgan",
      email: "rhonda.morgan@example.com",
      phone: "+1 (423) ***-0287",
      location: "Chattanooga, TN",
      ltv: "$280",
      orders: 1,
      priorTickets: 1,
      lastContact: "Customer repeated refund request after color unavailable email.",
      segment: "Amazon marketplace customer"
    },
    channel: "SMS",
    subject: "Customer wants refund after color unavailable",
    originalMessage:
      "Please refund order ID 112-6738726-4889836, ordered on Amazon. I got an email from Ryan Customer Excellence Team telling me the color I ordered is not available. I do not want another color. I want a refund. Please respond, customer: Rhonda Morgan.",
    translatedMessage:
      "请为 Amazon 订单 112-6738726-4889836 退款。我收到 Ryan Customer Excellence Team 的邮件，说我订的颜色没有货。我不想换其他颜色，我想退款。请回复，客户：Rhonda Morgan。",
    attachments: [],
    order: {
      orderNumber: "112-6738726-4889836",
      shopifyOrderId: "external://amazon/112-6738726-4889836",
      orderDate: "Jun 26, 2026",
      total: "$279.99",
      financialStatus: "Paid",
      fulfillmentStatus: "Unfulfilled",
      carrier: "Amazon",
      trackingNumber: "Not shipped",
      warehouse: "CA",
      items: [{ sku: "ADK-RED-1", name: "Adirondack Chair", variant: "Red / Single", quantity: 1, supplier: "Supplier C" }]
    },
    issueCategory: "Refund Request",
    sentiment: "Frustrated",
    priority: "High",
    status: "Open",
    assignedAgent: "Leo Grant",
    lastUpdated: "Today, 3:21 PM",
    sla: "At Risk",
    aiConfidence: 90,
    aiShortSummary: "Customer wants a refund because the ordered color is unavailable and they do not want a substitute.",
    aiDetailedSummary:
      "Rhonda references Amazon order 112-6738726-4889836 and says Customer Excellence informed her the selected color is unavailable. She explicitly refuses another color and requests a refund.",
    rootCauseHypothesis: "Inventory availability mismatch between marketplace listing and fulfillment inventory.",
    suggestedResolution: "Cancel unfulfilled order and initiate refund through Amazon/marketplace workflow. Confirm no alternate color will be sent.",
    suggestedReply:
      "Hi Rhonda, thank you for confirming. Since the color you ordered is unavailable and you do not want another color, we’ll move this toward cancellation and refund rather than sending a substitute. I’ll confirm once the marketplace refund step is completed.",
    approvalStatus: "Pending Review",
    followUpRequired: true,
    followUpDate: "Jul 2, 2026",
    followUpState: "Marketplace Refund",
    internalNotes: ["Check Amazon refund workflow; do not offer alternate color again.", "Repeated messages indicate response urgency."],
    timeline: [
      { id: "sms-6738-1", time: "Today, 3:21 PM", actor: "SMS", title: "Refund request received", detail: "Customer repeated refund request after color unavailable notice." },
      { id: "sms-6738-2", time: "Today, 3:22 PM", actor: "Helix AI", title: "Marketplace refund path detected", detail: "Order appears external/Amazon and unfulfilled." }
    ]
  }
];

export const managerMetrics: MetricCard[] = [
  { label: "Open tickets / 未处理工单", value: "38", helper: "11 need action today / 11 个今天需要处理", tone: "neutral" },
  { label: "SLA at risk / SLA 风险", value: "9", helper: "SMS escalations drove the increase / 短信升级带来风险上升", tone: "amber" },
  { label: "Avg response time / 平均响应时间", value: "38m", helper: "12m faster week over week / 比上周快 12 分钟", tone: "green" },
  { label: "Overdue follow-ups / 超期跟进", value: "7", helper: "Warehouse and refund queues are the drivers / 主要来自仓库和退款队列", tone: "red" }
];

export const categoryBreakdown = [
  { label: "Damaged Product / 产品损坏", value: 38 },
  { label: "Product Quality / 产品质量", value: 31 },
  { label: "Missing Parts / 缺少配件", value: 22 },
  { label: "Refund Request / 退款请求", value: 16 },
  { label: "Product Mismatch / 产品不符", value: 12 }
];

export const affectedProducts = [
  { name: "Patio Kingdom Adirondack Chair", sku: "ADK family", tickets: 34, delta: "+62%" },
  { name: "Harborview Patio Dining Chair", sku: "A123", tickets: 27, delta: "+48%" },
  { name: "Luxury Louvered Pergola", sku: "PER-LUX-12", tickets: 12, delta: "+18%" },
  { name: "Outdoor Dining Table", sku: "TBL-WHT-6", tickets: 9, delta: "+11%" }
];

export const warehousePatterns = [
  { warehouse: "NJ", tickets: 46, signal: "Adirondack quality and damaged furniture cluster" },
  { warehouse: "CA", tickets: 16, signal: "Pergola missing-part and marketplace availability cases" },
  { warehouse: "PA", tickets: 14, signal: "Refund and umbrella hardware follow-ups" }
];

export const supplierPatterns = [
  { supplier: "Supplier C", tickets: 44, signal: "Adirondack material, screw, and chair-leg quality spike" },
  { supplier: "Supplier D", tickets: 12, signal: "Pergola part-pack misses" },
  { supplier: "Supplier A", tickets: 10, signal: "Umbrella refund and hardware follow-ups" }
];

// Future integration point: replace this file with reads from Shopify MCP, email/SMS MCPs,
// and persisted AI outputs from the Helix orchestration service.
