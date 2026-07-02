"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Download, Home, Inbox, Lightbulb, LineChart, ListChecks, MessageSquareText } from "lucide-react";
import { LanguageToggle } from "./LanguageToggle";

const navItems = [
  { href: "/", label: "Support Inbox / 客服收件箱", icon: Inbox },
  { href: "/dashboard", label: "Manager Dashboard / 经理看板", icon: Home },
  { href: "/tasks", label: "Task Queue / 任务队列", icon: ListChecks },
  { href: "/analytics", label: "Complaint Analytics / 投诉分析", icon: BarChart3 },
  { href: "/insights", label: "Executive Insights / 高管洞察", icon: Lightbulb },
  { href: "/twilio-test", label: "Twilio Test / 短信测试", icon: MessageSquareText },
  { href: "/export", label: "Export Report / 导出报告", icon: Download }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-10 hidden w-72 border-r border-line bg-white px-5 py-6 lg:block">
      <div className="mb-8">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-ink text-sm font-bold text-white">H</div>
          <div>
            <p className="text-lg font-bold text-ink">Helix</p>
            <p className="text-xs text-moss">Support Intelligence / 客服智能</p>
          </div>
        </div>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${
                active ? "bg-mist text-fern" : "text-moss hover:bg-slate-50 hover:text-ink"
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="mt-5">
        <LanguageToggle />
      </div>
      <div className="absolute bottom-6 left-5 right-5 rounded-lg border border-line bg-mist p-4">
        <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-ink">
          <LineChart className="h-4 w-4 text-fern" />
          Live demo mode / 演示模式
        </div>
        <p className="text-xs leading-5 text-moss">Mock integrations require human approval. / 模拟集成数据，所有客户回复都需要人工审批。</p>
      </div>
    </aside>
  );
}
