import { Ticket } from "./types";

export type TicketExportField = {
  key: string;
  label: string;
  labelZh: string;
  width: number;
  getValue: (ticket: Ticket) => string;
};

export const ticketExportFields: TicketExportField[] = [
  { key: "ticketId", label: "Ticket ID", labelZh: "工单 ID", width: 12, getValue: (ticket) => ticket.id },
  { key: "customerName", label: "Customer Name", labelZh: "客户姓名", width: 22, getValue: (ticket) => ticket.customer.name },
  { key: "orderNumber", label: "Order Number", labelZh: "订单号", width: 14, getValue: (ticket) => ticket.order.orderNumber },
  { key: "channel", label: "Channel", labelZh: "渠道", width: 10, getValue: (ticket) => ticket.channel },
  { key: "issueCategory", label: "Issue Category", labelZh: "问题分类", width: 18, getValue: (ticket) => ticket.issueCategory },
  { key: "aiSummary", label: "AI Summary", labelZh: "AI 总结", width: 48, getValue: (ticket) => ticket.aiShortSummary },
  { key: "priority", label: "Priority", labelZh: "优先级", width: 12, getValue: (ticket) => ticket.priority },
  { key: "status", label: "Status", labelZh: "状态", width: 18, getValue: (ticket) => ticket.status },
  { key: "suggestedResolution", label: "Suggested Resolution", labelZh: "建议解决方案", width: 54, getValue: (ticket) => ticket.suggestedResolution },
  { key: "suggestedReply", label: "Suggested Reply", labelZh: "建议回复", width: 72, getValue: (ticket) => ticket.suggestedReply },
  { key: "approvalStatus", label: "Approval Status", labelZh: "审批状态", width: 20, getValue: (ticket) => ticket.approvalStatus },
  { key: "followUpRequired", label: "Follow-up Required", labelZh: "是否需要跟进", width: 18, getValue: (ticket) => (ticket.followUpRequired ? "Yes" : "No") },
  { key: "followUpDate", label: "Follow-up Date", labelZh: "跟进日期", width: 18, getValue: (ticket) => ticket.followUpDate },
  { key: "assignedAgent", label: "Assigned Agent", labelZh: "负责客服", width: 18, getValue: (ticket) => ticket.assignedAgent },
  { key: "lastUpdated", label: "Last Updated", labelZh: "最后更新", width: 18, getValue: (ticket) => ticket.lastUpdated }
];

export const defaultTicketExportFieldKeys = ticketExportFields.map((field) => field.key);

export function resolveTicketExportFields(selectedKeys?: string[]) {
  if (!selectedKeys?.length) return ticketExportFields;

  const fieldMap = new Map(ticketExportFields.map((field) => [field.key, field]));
  const selectedFields = selectedKeys.map((key) => fieldMap.get(key)).filter((field): field is TicketExportField => Boolean(field));

  return selectedFields.length ? selectedFields : ticketExportFields;
}

export function buildTicketExportRows(tickets: Ticket[], selectedKeys?: string[]) {
  const fields = resolveTicketExportFields(selectedKeys);

  return tickets.map((ticket) =>
    fields.reduce<Record<string, string>>((row, field) => {
      row[field.label] = field.getValue(ticket);
      return row;
    }, {})
  );
}

export function buildTicketExportColumnWidths(selectedKeys?: string[]) {
  return resolveTicketExportFields(selectedKeys).map((field) => ({ wch: field.width }));
}
