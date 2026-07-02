import { tickets } from "@/lib/mockData";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = (searchParams.get("q") || "").trim().toLowerCase();

  // Future Shopify MCP integration:
  // Replace this mock lookup with a Shopify order/customer search by order number,
  // email, phone, customer name, or SKU.
  const results = tickets
    .filter((ticket) => {
      if (!query) return true;
      const searchable = [
        ticket.id,
        ticket.customer.name,
        ticket.customer.email,
        ticket.customer.phone,
        ticket.order.orderNumber,
        ticket.order.shopifyOrderId,
        ...ticket.order.items.flatMap((item) => [item.sku, item.name, item.variant, item.supplier])
      ]
        .join(" ")
        .toLowerCase();

      return searchable.includes(query.replace("#", "")) || searchable.includes(query);
    })
    .slice(0, 8)
    .map((ticket) => ({
      ticketId: ticket.id,
      customer: ticket.customer,
      order: ticket.order,
      issueCategory: ticket.issueCategory,
      status: ticket.status,
      aiSummary: ticket.aiShortSummary
    }));

  return Response.json({
    source: "mock-shopify-data",
    query,
    count: results.length,
    results
  });
}
