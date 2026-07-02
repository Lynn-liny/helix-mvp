"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

type TicketKeyboardNavProps = {
  currentId: string;
  previousId?: string;
  nextId?: string;
};

export function TicketKeyboardNav({ currentId, previousId, nextId }: TicketKeyboardNavProps) {
  const router = useRouter();
  const [lastDirection, setLastDirection] = useState<"previous" | "next" | null>(null);

  const previousHref = previousId ? `/tickets/${previousId}` : "";
  const nextHref = nextId ? `/tickets/${nextId}` : "";

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      if (isTypingTarget(event.target)) return;

      if (event.key === "ArrowLeft" && previousId) {
        event.preventDefault();
        setLastDirection("previous");
        router.push(`/tickets/${previousId}`);
      }

      if (event.key === "ArrowRight" && nextId) {
        event.preventDefault();
        setLastDirection("next");
        router.push(`/tickets/${nextId}`);
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextId, previousId, router]);

  const statusText = useMemo(() => {
    if (lastDirection === "previous") return "正在打开上一条 / Opening previous ticket";
    if (lastDirection === "next") return "正在打开下一条 / Opening next ticket";
    return "按 ← / → 快速切换工单 / Press ← / → to move between tickets";
  }, [lastDirection]);

  return (
    <div className="mb-5 rounded-lg border border-line bg-white p-3 shadow-panel">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-clay">键盘导航 / Keyboard navigation</p>
          <p className="mt-1 text-sm text-moss">{statusText}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {previousId ? (
            <Link href={previousHref} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-sm font-semibold text-ink hover:border-fern">
              <ArrowLeft className="h-4 w-4" />
              上一条 {previousId}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-sm font-semibold text-moss opacity-60">
              <ArrowLeft className="h-4 w-4" />
              已是第一条
            </span>
          )}
          {nextId ? (
            <Link href={nextHref} className="focus-ring inline-flex items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-sm font-semibold text-ink hover:border-fern">
              <ArrowRight className="h-4 w-4" />
              下一条 {nextId}
            </Link>
          ) : (
            <span className="inline-flex items-center gap-2 rounded-lg border border-line bg-mist px-3 py-2 text-sm font-semibold text-moss opacity-60">
              <ArrowRight className="h-4 w-4" />
              已是最后一条
            </span>
          )}
        </div>
      </div>
      <p className="mt-2 text-xs leading-5 text-moss">
        在编辑回复或内部备注时，方向键会保留给输入框使用。/ While editing text, arrow keys stay inside the editor.
      </p>
    </div>
  );
}

function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false;
  const tagName = target.tagName.toLowerCase();
  return tagName === "input" || tagName === "textarea" || tagName === "select" || target.isContentEditable;
}
