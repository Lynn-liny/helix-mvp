"use client";

import { useState } from "react";
import { Search, SendHorizonal, Webhook } from "lucide-react";

type ApiResult = {
  title: string;
  body: string;
};

export function TwilioTestPanel() {
  const [inboundFrom, setInboundFrom] = useState("+16179433843");
  const [inboundBody, setInboundBody] = useState("Order #PKUS8100. The chairs are not what is pictured online and I want them replaced.");
  const [orderQuery, setOrderQuery] = useState("PKUS8100");
  const [smsTo, setSmsTo] = useState("");
  const [smsBody, setSmsBody] = useState("Hi Lisa, we received your message and an agent is reviewing replacement options.");
  const [result, setResult] = useState<ApiResult | null>(null);
  const [loading, setLoading] = useState(false);

  async function runRequest(title: string, request: () => Promise<Response>) {
    setLoading(true);
    try {
      const response = await request();
      const contentType = response.headers.get("content-type") || "";
      const body = contentType.includes("application/json") ? JSON.stringify(await response.json(), null, 2) : await response.text();
      setResult({ title, body });
    } catch (error) {
      setResult({ title: "Request failed / 请求失败", body: error instanceof Error ? error.message : "Unknown error" });
    } finally {
      setLoading(false);
    }
  }

  function simulateInbound() {
    runRequest("Inbound webhook response / 入站 Webhook 响应", () => {
      const body = new URLSearchParams({
        From: inboundFrom,
        Body: inboundBody
      });

      return fetch("/api/webhooks/twilio/sms", {
        method: "POST",
        body
      });
    });
  }

  function searchOrder() {
    runRequest("Shopify order search / Shopify 订单查询", () => fetch(`/api/shopify/orders/search?q=${encodeURIComponent(orderQuery)}`));
  }

  function sendSms() {
    runRequest("Send SMS result / 发送短信结果", () =>
      fetch("/api/replies/send-sms", {
        method: "POST",
        headers: {
          "content-type": "application/json"
        },
        body: JSON.stringify({
          ticketId: "SMS-8100",
          to: smsTo,
          message: smsBody
        })
      })
    );
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-5">
        <section className="rounded-lg border border-line bg-white p-5 shadow-panel">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-mist p-2 text-fern">
              <Webhook className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-clay">Inbound SMS / 收到短信</p>
              <h2 className="text-base font-semibold text-ink">Twilio webhook test / Twilio Webhook 测试</h2>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-[0.55fr_1fr]">
            <Field label="From / 发件号码" value={inboundFrom} onChange={setInboundFrom} />
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">Message / 短信内容</span>
              <textarea value={inboundBody} onChange={(event) => setInboundBody(event.target.value)} className="focus-ring mt-2 min-h-24 w-full rounded-lg border border-line bg-white p-3 text-sm leading-6 text-ink" />
            </label>
          </div>
          <button onClick={simulateInbound} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-lg bg-fern px-4 py-2.5 text-sm font-semibold text-white">
            <Webhook className="h-4 w-4" />
            Simulate inbound SMS / 模拟收到短信
          </button>
        </section>

        <section className="rounded-lg border border-line bg-white p-5 shadow-panel">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-mist p-2 text-fern">
              <Search className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-clay">Shopify context / Shopify 信息</p>
              <h2 className="text-base font-semibold text-ink">Search mock order / 查询模拟订单</h2>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Field label="Order, SKU, customer / 订单、SKU、客户" value={orderQuery} onChange={setOrderQuery} />
            <button onClick={searchOrder} className="focus-ring mt-6 inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink sm:self-start">
              <Search className="h-4 w-4" />
              Search / 查询
            </button>
          </div>
        </section>

        <section className="rounded-lg border border-line bg-white p-5 shadow-panel">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-mist p-2 text-fern">
              <SendHorizonal className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-clay">Outbound SMS / 发送短信</p>
              <h2 className="text-base font-semibold text-ink">Send approved reply / 发送已审核回复</h2>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-[0.55fr_1fr]">
            <Field label="To / 收件号码" value={smsTo} onChange={setSmsTo} placeholder="+1..." />
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">Approved message / 已审核内容</span>
              <textarea value={smsBody} onChange={(event) => setSmsBody(event.target.value)} className="focus-ring mt-2 min-h-24 w-full rounded-lg border border-line bg-white p-3 text-sm leading-6 text-ink" />
            </label>
          </div>
          <button onClick={sendSms} className="focus-ring mt-4 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-semibold text-white">
            <SendHorizonal className="h-4 w-4" />
            Send test SMS / 发送测试短信
          </button>
        </section>
      </div>

      <aside className="rounded-lg border border-line bg-ink p-5 text-white shadow-panel">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">Integration endpoints / 集成地址</p>
        <div className="mt-4 space-y-3 text-sm">
          <Endpoint value="/api/webhooks/twilio/sms" />
          <Endpoint value="/api/shopify/orders/search" />
          <Endpoint value="/api/replies/send-sms" />
        </div>
        <div className="mt-5 rounded-lg border border-white/15 bg-white/10 p-4">
          <p className="text-sm font-semibold">Test result / 测试结果</p>
          <pre className="mt-3 max-h-[520px] overflow-auto whitespace-pre-wrap rounded-lg bg-black/25 p-3 text-xs leading-5 text-slate-100">
            {loading ? "Running test... / 正在测试..." : result ? `${result.title}\n\n${result.body}` : "No test run yet. / 还没有运行测试。"}
          </pre>
        </div>
      </aside>
    </div>
  );
}

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (value: string) => void; placeholder?: string }) {
  return (
    <label className="block w-full">
      <span className="text-xs font-semibold uppercase tracking-wide text-moss">{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="focus-ring mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink"
      />
    </label>
  );
}

function Endpoint({ value }: { value: string }) {
  return <code className="block rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-slate-100">{value}</code>;
}
