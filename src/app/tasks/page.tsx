import { AppShell } from "@/components/AppShell";
import { TaskQueue } from "@/components/TaskQueue";

export default function TasksPage() {
  return (
    <AppShell>
      <div className="mb-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-clay">任务队列 / Task Queue</p>
        <h1 className="mt-1 text-3xl font-bold text-ink">已批准内部任务 / Approved internal work</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-moss">
          只有客服在工单中人工批准后，AI 生成任务才会进入这里。/ AI-generated tasks appear here only after a human approves them from a ticket.
        </p>
      </div>
      <TaskQueue />
    </AppShell>
  );
}
