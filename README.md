# Helix MVP

Hackathon-ready demo of Helix: an AI Customer Support Intelligence Platform for Shopify brands.

## Demo Flow

1. Open the Support Inbox.
2. Open ticket `T-4821` for the damaged Harborview chair leg.
3. Review the original customer email, attachments placeholder, linked Shopify order `#4821`, customer history, AI summary, classification, sentiment, confidence, root-cause hypothesis, suggested resolution, and suggested reply.
4. Use Approve, Edit, or Reject. Nothing is automatically sent; approval updates visible state and adds a timeline event.
5. Visit Manager Dashboard, Complaint Analytics, Executive Insights, and Export Report.
6. Click Export `.xlsx` to download the current ticket/report data.

## Setup

```bash
cd "/Users/lynn/Documents/ABI healthcare Hackathon/helix-mvp"
/Users/lynn/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/pnpm install
/Users/lynn/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node node_modules/next/dist/bin/next dev -H 127.0.0.1 -p 3000
```

If pnpm prompts about ignored build scripts for `unrs-resolver`, the app can still run; it is an optional dependency build approval warning in this environment. The direct `next` command above is the verified local run path.

To verify a production build:

```bash
/Users/lynn/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin/node node_modules/next/dist/bin/next build
```

## What Is Mocked

- Shopify order/customer/product/fulfillment data
- Email and SMS message ingestion
- AI classification, summaries, confidence, suggested resolution, suggested reply, and root-cause findings
- Timeline, approval records, follow-up state, dashboards, and analytics rollups

The core mock scenario is an outdoor furniture customer reporting a damaged chair leg for Shopify order `#4821`, product SKU `A123`, Warehouse `NJ`, and Supplier C.

## Future Integration Points

- Shopify MCP would replace `src/lib/mockData.ts` order, customer, fulfillment, SKU, warehouse, and supplier records.
- Email/SMS MCPs would replace the mock original messages and create/update conversation records.
- A real LLM orchestration service would generate summaries, classification, confidence, root-cause hypotheses, suggested resolutions, and reply drafts.
- Approval-gated execution endpoints would send replies or create Shopify tasks only after a human approves.
