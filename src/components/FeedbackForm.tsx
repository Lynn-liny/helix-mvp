"use client";

import { useEffect, useState } from "react";
import { MessageSquarePlus, SendHorizonal } from "lucide-react";

type FeedbackType = "Product feedback" | "Bug report" | "Data issue" | "Workflow request";

type FeedbackItem = {
  id: string;
  type: FeedbackType;
  priority: "Normal" | "High" | "Urgent";
  message: string;
  contact: string;
  createdAt: string;
};

const storageKey = "helix-feedback-demo";

export function FeedbackForm() {
  const [type, setType] = useState<FeedbackType>("Product feedback");
  const [priority, setPriority] = useState<FeedbackItem["priority"]>("Normal");
  const [message, setMessage] = useState("");
  const [contact, setContact] = useState("");
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(storageKey);
    if (!saved) return;

    try {
      setItems(JSON.parse(saved) as FeedbackItem[]);
    } catch {
      setItems([]);
    }
  }, []);

  function saveFeedback(nextItems: FeedbackItem[]) {
    setItems(nextItems);
    window.localStorage.setItem(storageKey, JSON.stringify(nextItems));
  }

  function submitFeedback(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!message.trim()) return;

    const nextItem: FeedbackItem = {
      id: `FB-${Date.now()}`,
      type,
      priority,
      message: message.trim(),
      contact: contact.trim(),
      createdAt: "Just now / 刚刚"
    };

    saveFeedback([nextItem, ...items].slice(0, 4));
    setMessage("");
    setContact("");
    setSubmitted(true);
  }

  return (
    <div className="rounded-lg border border-line bg-white shadow-panel">
      <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-clay">Feedback loop / 用户反馈</p>
          <h2 className="text-base font-semibold text-ink">Submit product feedback / 提交产品反馈</h2>
        </div>
        <div className="rounded-lg bg-mist p-2 text-fern">
          <MessageSquarePlus className="h-5 w-5" />
        </div>
      </div>

      <div className="grid gap-5 p-5 lg:grid-cols-[1.1fr_0.9fr]">
        <form onSubmit={submitFeedback} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">Type / 类型</span>
              <select
                value={type}
                onChange={(event) => setType(event.target.value as FeedbackType)}
                className="focus-ring mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink"
              >
                <option value="Product feedback">Product feedback / 产品反馈</option>
                <option value="Bug report">Bug report / 问题报告</option>
                <option value="Data issue">Data issue / 数据问题</option>
                <option value="Workflow request">Workflow request / 流程需求</option>
              </select>
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wide text-moss">Priority / 优先级</span>
              <select
                value={priority}
                onChange={(event) => setPriority(event.target.value as FeedbackItem["priority"])}
                className="focus-ring mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink"
              >
                <option value="Normal">Normal / 普通</option>
                <option value="High">High / 高</option>
                <option value="Urgent">Urgent / 紧急</option>
              </select>
            </label>
          </div>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-moss">Feedback / 反馈内容</span>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Tell us what should be improved, corrected, or added. / 告诉我们哪里需要改进、修正或新增。"
              className="focus-ring mt-2 min-h-32 w-full rounded-lg border border-line bg-white p-3 text-sm leading-6 text-ink"
            />
          </label>

          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wide text-moss">Contact optional / 联系方式（选填）</span>
            <input
              value={contact}
              onChange={(event) => setContact(event.target.value)}
              placeholder="name@company.com / 邮箱或姓名"
              className="focus-ring mt-2 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm text-ink"
            />
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <button className="focus-ring inline-flex items-center justify-center gap-2 rounded-lg bg-fern px-4 py-2.5 text-sm font-semibold text-white">
              <SendHorizonal className="h-4 w-4" />
              Submit feedback / 提交反馈
            </button>
            {submitted ? <p className="text-sm font-semibold text-fern">Feedback captured for demo review. / 反馈已记录，供演示复盘。</p> : null}
          </div>
        </form>

        <div className="rounded-lg border border-line bg-mist p-4">
          <p className="text-sm font-semibold text-ink">Recent feedback / 最近反馈</p>
          <div className="mt-3 space-y-3">
            {items.length ? (
              items.map((item) => (
                <div key={item.id} className="rounded-lg border border-line bg-white p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-clay">{item.type}</p>
                    <p className="text-xs font-semibold text-moss">{item.priority}</p>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-ink">{item.message}</p>
                  <p className="mt-2 text-xs text-moss">{item.contact || "No contact provided / 未提供联系方式"} · {item.createdAt}</p>
                </div>
              ))
            ) : (
              <div className="rounded-lg border border-dashed border-line bg-white p-4 text-sm leading-6 text-moss">
                No feedback submitted yet. Use this space during the demo to capture operator requests. / 还没有提交反馈。演示时可以用这里记录运营人员的需求。
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
