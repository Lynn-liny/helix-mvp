import { AppShell } from "@/components/AppShell";
import { TwilioTestPanel } from "@/components/TwilioTestPanel";

export default function TwilioTestPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">Twilio test mode / Twilio 测试模式</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">SMS integration sandbox / 短信集成沙盒</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-moss">
          Test inbound SMS, Shopify order lookup, and approved SMS replies before connecting production credentials. / 在接入生产密钥前，先测试短信入站、Shopify 订单查询和已审核短信回复。
        </p>
      </div>
      <TwilioTestPanel />
    </AppShell>
  );
}
