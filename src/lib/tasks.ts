import { Ticket } from "./types";
import { saveAuditEvent } from "./audit";

export type TaskStatus = "Proposed" | "Approved" | "Dismissed" | "In Progress" | "Done";

export type AITask = {
  id: string;
  ticketId: string;
  customerName: string;
  orderNumber: string;
  title: string;
  owner: string;
  due: string;
  reason: string;
  risk: "Normal" | "High" | "Urgent";
  status: TaskStatus;
  approvedAt?: string;
};

export const approvedTaskStorageKey = "helix-approved-tasks";

export function buildTasks(ticket: Ticket): AITask[] {
  const product = ticket.order.items[0];
  const warehouse = ticket.order.warehouse;
  const supplier = product?.supplier || "Supplier";
  const lower = `${ticket.issueCategory} ${ticket.rootCauseHypothesis} ${ticket.suggestedResolution}`.toLowerCase();
  const base = {
    ticketId: ticket.id,
    customerName: ticket.customer.name,
    orderNumber: ticket.order.orderNumber
  };

  if (lower.includes("safety") || lower.includes("collapsed") || ticket.priority === "Urgent") {
    return [
      {
        ...base,
        id: `${ticket.id}-qa`,
        title: "Route photos to product QA / 将照片转给产品 QA",
        owner: "Product QA",
        due: "Today / 今天",
        risk: "Urgent",
        status: "Proposed",
        reason: "Customer describes collapse or injury risk, so evidence should be reviewed before the ticket is closed. / 客户描述坍塌或受伤风险，因此关闭工单前需要 QA 审核证据。"
      },
      {
        ...base,
        id: `${ticket.id}-manager`,
        title: "Request manager approval for refund or replacement / 请求经理审批退款或换货",
        owner: "CX Manager",
        due: "Today / 今天",
        risk: "Urgent",
        status: "Proposed",
        reason: "Safety-related cases need manager review before sending the final resolution. / 安全相关案例在发送最终方案前需要经理审核。"
      }
    ];
  }

  if (lower.includes("missing") || lower.includes("part")) {
    return [
      {
        ...base,
        id: `${ticket.id}-part`,
        title: `Create replacement part request for ${product?.sku || "item"} / 创建替换零件请求`,
        owner: `Warehouse ${warehouse} / ${warehouse} 仓库`,
        due: "Within 1 business day / 1 个工作日内",
        risk: "Normal",
        status: "Proposed",
        reason: "The suggested resolution is to ship a replacement part with no return required. / 建议解决方案是补寄替换零件且无需退回。"
      }
    ];
  }

  if (lower.includes("refund")) {
    return [
      {
        ...base,
        id: `${ticket.id}-finance`,
        title: "Verify refund transaction status / 核实退款交易状态",
        owner: "Finance",
        due: "Today / 今天",
        risk: "High",
        status: "Proposed",
        reason: "Customer is asking about refund timing, so finance should confirm status before the agent replies. / 客户询问退款时间，因此客服回复前需要财务确认状态。"
      }
    ];
  }

  if (lower.includes("mismatch") || lower.includes("website") || lower.includes("old/new")) {
    return [
      {
        ...base,
        id: `${ticket.id}-inventory`,
        title: "Check old-design replacement inventory / 检查旧款替换库存",
        owner: `Warehouse ${warehouse} / ${warehouse} 仓库`,
        due: "Today / 今天",
        risk: "High",
        status: "Proposed",
        reason: "Customer says the received product does not match the website photos, so inventory should confirm whether prior-design stock exists. / 客户表示收到的产品和网站图片不一致，因此需要库存确认是否有旧款可替换。"
      },
      {
        ...base,
        id: `${ticket.id}-ecom`,
        title: "Flag product photo mismatch to ecommerce / 通知电商团队检查产品图片",
        owner: "Ecommerce",
        due: "This week / 本周",
        risk: "Normal",
        status: "Proposed",
        reason: `Helix detected a possible content mismatch tied to ${supplier}. / Helix 检测到可能与 ${supplier} 相关的商品内容不一致。`
      }
    ];
  }

  return [
    {
      ...base,
      id: `${ticket.id}-follow-up`,
      title: "Schedule follow-up reminder / 安排跟进提醒",
      owner: ticket.assignedAgent,
      due: ticket.followUpDate || "Tomorrow / 明天",
      risk: ticket.sla === "At Risk" ? "High" : "Normal",
      status: "Proposed",
      reason: "The ticket has an open resolution path and should not depend on agent memory. / 工单仍有待处理路径，不能只依赖客服记忆。"
    }
  ];
}

export function readApprovedTasks() {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(window.localStorage.getItem(approvedTaskStorageKey) || "[]") as AITask[];
  } catch {
    return [];
  }
}

export function saveApprovedTask(task: AITask) {
  const approvedTask: AITask = {
    ...task,
    status: "Approved",
    approvedAt: "Just now / 刚刚"
  };

  const existing = readApprovedTasks();
  const withoutDuplicate = existing.filter((item) => item.id !== task.id);
  const next = [approvedTask, ...withoutDuplicate];
  window.localStorage.setItem(approvedTaskStorageKey, JSON.stringify(next));
  saveAuditEvent({
    ticketId: task.ticketId,
    action: "TASK_APPROVED",
    actor: "Maya Chen",
    title: "AI-generated task approved / AI 生成任务已批准",
    detail: `${task.title} was approved and moved into the internal task queue. / 该任务已批准并进入内部任务队列。`,
    payload: {
      taskId: task.id,
      owner: task.owner,
      risk: task.risk
    }
  });
  window.dispatchEvent(new Event("helix-tasks-updated"));
  return approvedTask;
}

export function updateStoredTaskStatus(taskId: string, status: TaskStatus) {
  const current = readApprovedTasks();
  const changedTask = current.find((task) => task.id === taskId);
  const next = current.map((task) => (task.id === taskId ? { ...task, status } : task));
  window.localStorage.setItem(approvedTaskStorageKey, JSON.stringify(next));
  if (changedTask) {
    saveAuditEvent({
      ticketId: changedTask.ticketId,
      action: "TASK_STATUS_CHANGED",
      actor: changedTask.owner,
      title: "Task status updated / 任务状态已更新",
      detail: `${changedTask.title} moved to ${status}. / 任务状态已更新为 ${status}。`,
      payload: {
        taskId,
        status,
        owner: changedTask.owner
      }
    });
  }
  window.dispatchEvent(new Event("helix-tasks-updated"));
  return next;
}
