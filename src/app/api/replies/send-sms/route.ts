type SendSmsPayload = {
  to?: string;
  message?: string;
  ticketId?: string;
};

function missingTwilioConfig() {
  return !process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_FROM_NUMBER;
}

export async function POST(request: Request) {
  const payload = (await request.json()) as SendSmsPayload;
  const to = payload.to?.trim();
  const message = payload.message?.trim();

  if (!to || !message) {
    return Response.json({ ok: false, error: "Missing recipient phone number or message." }, { status: 400 });
  }

  const testMode = process.env.TWILIO_TEST_MODE !== "false";

  // Human approval rule:
  // This endpoint should only be called after an agent clicks Approve/Edit + Approve.
  // The current demo page calls it manually for Twilio trial testing.
  if (testMode || missingTwilioConfig()) {
    return Response.json({
      ok: true,
      mode: "mock",
      ticketId: payload.ticketId || null,
      to,
      from: process.env.TWILIO_FROM_NUMBER || "+10000000000",
      sid: `SM_MOCK_${Date.now()}`,
      message,
      note: "SMS was not sent. Set TWILIO_TEST_MODE=false and add Twilio credentials to send a real trial SMS."
    });
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID as string;
  const authToken = process.env.TWILIO_AUTH_TOKEN as string;
  const from = process.env.TWILIO_FROM_NUMBER as string;

  const body = new URLSearchParams({
    To: to,
    From: from,
    Body: message
  });

  // Future Email/SMS provider layer:
  // Move Twilio-specific code behind a messaging provider interface so email,
  // SMS, and future channels share audit logging and approval checks.
  const twilioResponse = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${accountSid}:${authToken}`).toString("base64")}`,
      "content-type": "application/x-www-form-urlencoded"
    },
    body
  });

  const result = await twilioResponse.json();

  if (!twilioResponse.ok) {
    return Response.json({ ok: false, mode: "twilio", error: result }, { status: twilioResponse.status });
  }

  return Response.json({
    ok: true,
    mode: "twilio",
    ticketId: payload.ticketId || null,
    sid: result.sid,
    status: result.status,
    to: result.to,
    from: result.from
  });
}
