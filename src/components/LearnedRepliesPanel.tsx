"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Brain, CheckCircle2 } from "lucide-react";
import { ConfidenceBadge } from "./Badge";
import { getRelevantLearnedReplies, LearnedReply } from "@/lib/learning";
import { Ticket } from "@/lib/types";

type RelevantLearnedReply = LearnedReply & {
  score: number;
  matchReason: string;
};

export function LearnedRepliesPanel({ ticket }: { ticket: Ticket }) {
  const [learnedReplies, setLearnedReplies] = useState<RelevantLearnedReply[]>([]);

  useEffect(() => {
    function syncLearnedReplies() {
      setLearnedReplies(getRelevantLearnedReplies(ticket));
    }

    syncLearnedReplies();
    window.addEventListener("helix-learning-updated", syncLearnedReplies);
    window.addEventListener("storage", syncLearnedReplies);
    return () => {
      window.removeEventListener("helix-learning-updated", syncLearnedReplies);
      window.removeEventListener("storage", syncLearnedReplies);
    };
  }, [ticket]);

  return (
    <div className="space-y-3">
      <div className="rounded-lg border border-violet-200 bg-violet-50 p-4">
        <div className="flex items-center gap-2 text-violet-900">
          <Brain className="h-4 w-4" />
          <p className="text-xs font-semibold uppercase tracking-wide">回复学习 / Reply learning</p>
        </div>
        <p className="mt-2 text-sm leading-6 text-violet-950">
          Helix 会把人工批准后的最终回复保存为已验证案例，后续相似工单会优先参考这些真实运营答案。/ Helix saves human-approved final replies as verified examples for future similar tickets.
        </p>
      </div>

      {learnedReplies.length ? (
        learnedReplies.map((reply) => (
          <article key={reply.id} className="rounded-lg border border-line bg-white p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <Link href={`/tickets/${reply.ticketId}`} className="text-sm font-semibold text-ink hover:text-fern">
                  {reply.ticketId} · {reply.customerName}
                </Link>
                <p className="mt-1 text-xs text-moss">
                  {reply.issueCategory} · SKU {reply.sku} · {reply.supplier}
                </p>
              </div>
              <ConfidenceBadge score={reply.score} />
            </div>
            <div className="mt-3 rounded-lg bg-mist p-3 text-sm leading-6 text-moss">
              <p className="font-semibold text-ink">{reply.matchReason}</p>
              <p className="mt-2 line-clamp-4">{reply.finalReply}</p>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide text-violet-700">
              <CheckCircle2 className="h-4 w-4" />
              已人工批准{reply.edited ? "并编辑" : ""} / Human approved{reply.edited ? " after edit" : ""}
            </div>
          </article>
        ))
      ) : (
        <div className="rounded-lg border border-dashed border-line bg-mist p-4 text-sm leading-6 text-moss">
          暂时还没有相似的已验证回复。批准几个最终回复后，这里会显示 Helix 学到的案例。/ No similar verified replies yet. Approve final replies and Helix will surface learned examples here.
        </div>
      )}
    </div>
  );
}
