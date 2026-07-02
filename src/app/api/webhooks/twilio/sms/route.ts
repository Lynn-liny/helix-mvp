function classifyMessage(body: string) {
  const text = body.toLowerCase();

  if (text.includes("refund")) return "Refund Delay";
  if (text.includes("missing") || text.includes("part")) return "Missing Parts";
  if (text.includes("broken") || text.includes("damaged") || text.includes("collapsed")) return "Damaged Product";
  if (text.includes("wrong") || text.includes("not what") || text.includes("different")) return "Product Mismatch";

  return "General Support";
}

function buildTwiml(message: string) {
  return `<?xml version="1.0" encoding="UTF-8"?><Response><Message>${message}</Message></Response>`;
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  let from = "";
  let body = "";

  if (contentType.includes("application/json")) {
    const payload = await request.json();
    from = payload.From || payload.from || "";
    body = payload.Body || payload.body || "";
  } else {
    const formData = await request.formData();
    from = String(formData.get("From") || "");
    body = String(formData.get("Body") || "");
  }

  const issueCategory = classifyMessage(body);

  // Future real LLM integration:
  // Send the inbound SMS body and linked Shopify context to the model to produce
  // summary, sentiment, confidence, suggested resolution, and draft reply.
  //
  // Future persistence:
  // Save this inbound SMS as a ticket/conversation event in the database.
  console.log("[Twilio inbound SMS mock]", { from, body, issueCategory });

  const responseText =
    "Thanks for contacting Patio Kingdom. We received your message and a support agent will review it before any reply is sent.";

  return new Response(buildTwiml(responseText), {
    headers: {
      "content-type": "text/xml"
    }
  });
}

export async function GET() {
  return Response.json({
    ok: true,
    endpoint: "/api/webhooks/twilio/sms",
    method: "POST",
    status: "ready",
    note: "Use this as the Twilio Messaging webhook URL. The current MVP records/logs mock inbound SMS and returns TwiML."
  });
}
