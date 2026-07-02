"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

type Language = "en" | "zh";

type LanguageContextValue = {
  language: Language;
  toggleLanguage: () => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

const originalText = new WeakMap<Text, string>();
const languageStorageKey = "helix-language-v2";

const translations: Record<string, string> = {
  "Repeat outdoor dining customer": "复购户外餐桌客户",
  "Recent patio set buyer": "近期庭院套装买家",
  "Urban balcony customer": "城市阳台客户",
  "Multi-chair outdoor seating customer": "多椅户外座椅客户",
  "Repeat Adirondack chair buyer": "复购 Adirondack 椅子客户",
  "First-time chair customer": "首次购买椅子客户",
  "Pergola customer": "凉棚客户",
  "Escalated refund customer": "升级退款客户",
  "Outdoor dining customer": "户外餐桌客户",
  "Amazon marketplace customer": "Amazon 平台客户",
  "Asked about teak care kit; resolved with care guide.": "曾咨询柚木护理套装，已通过护理指南解决。",
  "Asked for delivery window on sectional order.": "曾咨询组合沙发订单的配送时间。",
  "No prior support history.": "没有历史客服记录。",
  "Asked whether older chair design was still available.": "曾询问旧款椅子设计是否仍有库存。",
  "Sent chair assembly photos with circled screw failures.": "发送过椅子安装照片，并圈出螺丝失效位置。",
  "Sent Costco order screenshot and requested missing L1 part.": "发送过 Costco 订单截图，并要求补发缺失的 L1 零件。",
  "Customer followed up repeatedly about refund visibility.": "客户多次跟进退款是否到账。",
  "Sent photos of damaged table and torn packaging.": "发送过损坏桌子和破损包装的照片。",
  "Customer repeated refund request after color unavailable email.": "客户收到颜色无货邮件后反复要求退款。",

  "Customer reports a cracked Harborview chair leg from Shopify order #4821.": "客户反馈 Shopify 订单 #4821 的 Harborview 椅子有一条椅腿开裂。",
  "Elena received four Harborview Patio Dining Chairs from SKU A123. One leg is cracked through the bolt hole and photos were attached. The order was fulfilled from Warehouse NJ and the item supplier is Supplier C. Customer wants a fast fix before weekend use.": "Elena 收到 4 把 SKU A123 的 Harborview 户外餐椅，其中一条椅腿在螺丝孔位置裂开，并已上传照片。订单由 NJ 仓库发货，供应商为 Supplier C。客户希望在周末使用前尽快解决。",
  "Likely transit or packing damage. Pattern detection shows damaged chair complaints are up 48%, concentrated in SKU A123 from Warehouse NJ and Supplier C.": "可能是运输或包装损坏。趋势检测显示椅子损坏投诉上升 48%，集中在 NJ 仓库和 Supplier C 的 SKU A123。",
  "Ship one replacement chair leg for SKU A123, no return required. Ask warehouse to inspect current A123 packaging before the next outbound batch.": "补寄一条 SKU A123 的替换椅腿，无需退回损坏件。要求仓库在下一批出库前检查 A123 当前包装。",
  "Photo shows crack through bolt hole; replacement part is enough.": "照片显示裂纹穿过螺丝孔，补寄替换零件即可。",
  "Policy allows no-return replacement for sub-$50 parts.": "政策允许低于 50 美元的零件免退货补发。",

  "Customer is missing the screw pack for umbrella base order #4817.": "客户反馈订单 #4817 的伞座缺少螺丝包。",
  "Marcus received the umbrella base but the hardware pack was not included. Order is paid and fulfilled from PA warehouse.": "Marcus 收到伞座，但五金包没有随货附上。订单已付款，并由 PA 仓库完成履约。",
  "Single missing hardware case; no current SKU-level spike.": "单个五金缺失案例，目前没有 SKU 级别的异常上升。",
  "Ship replacement hardware pack U441-HW, no return required.": "补寄 U441-HW 五金包，无需客户退回商品。",
  "Warehouse task created yesterday.": "仓库任务已于昨天创建。",

  "Customer believes slate cushions may be the wrong color.": "客户认为 slate 坐垫颜色可能不正确。",
  "Customer received C778 slate cushions but says the actual color appears blue. Attachment should be checked against product photos and warehouse pick record.": "客户收到 C778 slate 坐垫，但表示实物颜色看起来偏蓝。需要用附件照片对照产品图片和仓库拣货记录。",
  "Possible lighting/photo mismatch or wrong variant pick; not enough cases for a pattern.": "可能是光线/照片差异，也可能是仓库拣错颜色；当前案例数量不足以形成趋势。",
  "Ask for label photo and compare SKU/variant before offering exchange.": "先请客户提供包装标签照片，对比 SKU/variant 后再决定是否换货。",
  "Check pick photo if label confirms slate.": "如果标签确认是 slate，需要检查仓库拣货照片。",

  "Customer says six Adirondack chairs differ from the website photos and lack back support.": "客户称 6 把 Adirondack 椅子与网站图片不一致，并且椅背缺乏支撑。",
  "Lisa references order #PKUS8100 and says all six Adirondack chairs have a different back construction than shown online. Customer reports the chairs lean too far back, feel unsafe, and wants replacement chairs.": "Lisa 提供订单 #PKUS8100，表示 6 把 Adirondack 椅子的椅背结构与网站展示不同。客户反馈椅子向后倾斜过多、感觉不安全，并希望更换。",
  "Possible old/new product version mismatch or website imagery not matching current construction. Similar chair-design complaints appear across SMS threads.": "可能是新旧产品版本不一致，或网站图片与当前结构不匹配。多个 SMS 工单中出现类似椅子设计投诉。",
  "Offer available previous-design replacement chairs if inventory exists; otherwise escalate to manager for replacement or partial refund options.": "如果旧款设计仍有库存，提供旧款替换椅；否则升级给经理处理换货或部分退款方案。",
  "Check old-design inventory before replying.": "回复前先检查旧款设计库存。",
  "Potential website/product content mismatch should be flagged to ecommerce team.": "可能存在网站内容与产品实物不一致，需要通知电商团队。",
  "Checking Replacement Inventory": "正在检查替换库存",
  "Hi Lisa, thank you for explaining the issue and sending the photos. I’m sorry the chairs do not match what you expected from the website. I’m checking whether we have the previous back-support design available and will come back with replacement options for all six chairs before we ask you to take any next steps.": "Hi Lisa，谢谢你说明问题并发送照片。很抱歉这些椅子和你在网站上看到的预期不一致。我正在确认是否还有之前带背部支撑设计的库存，在要求你采取下一步操作前，我会先给你提供 6 把椅子的替换方案。",

  "Customer requests refund because Adirondack chairs are falling apart after 2-3 uses.": "客户要求退款，因为 Adirondack 椅子使用 2-3 次后开始散架。",
  "Customer reports screws do not hold, material is stripped, and chairs cannot be reassembled. Photos show circled failure points. The tone is escalated and the customer requests a refund rather than more troubleshooting.": "客户反馈螺丝固定不住、材料被拧坏，椅子无法重新组装。照片中圈出了故障点。客户语气已经升级，并要求退款，不希望继续排查安装问题。",
  "Likely material fastener failure on Adirondack chair SKU family from Supplier C. Multiple SMS threads mention loose screws, stripped material, wobbling, and collapse risk.": "很可能是 Supplier C 的 Adirondack 椅子 SKU 系列存在材料/紧固件失效问题。多个 SMS 工单提到螺丝松动、材料滑牙、晃动和坍塌风险。",
  "Escalate to manager; offer refund or replacement without requiring customer to troubleshoot again. Flag Supplier C QA review for fastener/material hold strength.": "升级给经理；提供退款或换货方案，不再要求客户继续自行排查。要求 Supplier C 对紧固件和材料握持强度进行 QA 复查。",
  "High escalation risk; avoid restocking fee language.": "升级风险高，避免提及补货费/restocking fee。",
  "Photos support product-quality claim.": "照片支持产品质量问题判断。",
  "Manager Review": "经理审核",
  "Hi Matt, I’m sorry this has become so frustrating. Based on your photos and the issue you described, we should not ask you to keep reassembling the chairs. I’m escalating this for a refund/replacement review now and will update you with the next step today.": "Hi Matt，很抱歉这件事让你这么沮丧。根据你提供的照片和描述，我们不应该再要求你继续重新组装椅子。我现在会升级处理退款/换货审核，并在今天给你下一步更新。",

  "Customer reports an Adirondack chair collapsed while in use and requests replacement.": "客户反馈 Adirondack 椅子使用中坍塌，并要求更换。",
  "Customer bought two Adirondack chairs and says one collapsed while they were sitting in it, almost causing injury. Photo evidence shows material breakage. Order #PKUS7391 is linked to Supplier C and Warehouse NJ.": "客户购买了两把 Adirondack 椅子，其中一把在使用时坍塌，差点造成受伤。照片证据显示材料断裂。订单 #PKUS7391 关联 Supplier C 和 NJ 仓库。",
  "Safety-related material failure may be connected to the same Adirondack chair fastener/material issue cluster.": "该安全相关材料失效问题可能与同一批 Adirondack 椅子的紧固件/材料问题聚类有关。",
  "Treat as safety escalation. Offer replacement or refund, request no further use of affected chair, and route photos to product QA.": "按安全风险升级处理。提供换货或退款，要求客户停止使用受影响椅子，并将照片转给产品 QA。",
  "Safety language required.": "回复中必须包含安全提示。",
  "Route to QA and manager before closing.": "关闭前需要转给 QA 和经理。",
  "Safety Escalation": "安全风险升级",
  "Hi Gary, I’m very sorry this happened. Please stop using the affected chair for now. I’ve linked your order #PKUS7391 and am escalating this as a safety-related product issue. We can arrange a replacement or refund review and I’ll follow up with the next step today.": "Hi Gary，非常抱歉发生这种情况。请先停止使用受影响的椅子。我已经关联你的订单 #PKUS7391，并将此作为安全相关产品问题升级处理。我们可以安排换货或退款审核，我会在今天跟进下一步。",

  "Customer is missing L1 part from pergola order #PKUS12649.": "客户反馈 pergola 订单 #PKUS12649 缺少 L1 零件。",
  "Customer purchased a pergola and reports part L1 is missing. They provided the order confirmation and shipping address in SMS. Prior agent reply already registered the replacement request.": "客户购买 pergola 后反馈缺少 L1 零件，并在短信中提供了订单确认和收货地址。之前客服已经登记了补发申请。",
  "Likely kit packing miss. Similar L1/H1 missing-part requests suggest parts-pick validation may need review.": "可能是套件打包遗漏。类似 L1/H1 缺件请求说明零件拣选校验流程需要复查。",
  "Ship replacement L1 part to verified address, no return required, and send tracking when processed.": "将 L1 替换件寄到已验证地址，无需退回原商品，并在处理后发送物流追踪。",
  "Address captured in original SMS but hidden from demo UI.": "地址已在原始短信中记录，但在演示 UI 中隐藏。",
  "No return required for missing part.": "缺失零件无需退回任何商品。",
  "Waiting Tracking": "等待物流",
  "Hi Anwar, thank you for sending the order details. We’ve registered your replacement request for Part L1 and will ship it to the address you provided. I’ll update you with tracking once the shipment is processed.": "Hi Anwar，谢谢你发送订单信息。我们已经登记了 L1 零件的补发请求，并会寄到你提供的地址。发货处理完成后，我会把物流追踪信息发给你。",

  "Customer is frustrated that a promised refund is not visible after six days.": "客户对承诺的退款 6 天后仍未到账感到不满。",
  "Customer says the refund was promised within two business days but still is not visible. They also received conflicting instructions about whether to keep or return the umbrella. They ask where the refund is and how to return the item if needed.": "客户表示退款原本承诺 2 个工作日到账，但现在仍未看到。他们还收到过关于是否保留或退回雨伞的矛盾说明。客户询问退款在哪里，以及如需退货该如何操作。",
  "Refund communication inconsistency and unclear return ownership. Risk is service-process driven, not product-quality driven.": "退款沟通不一致，退货责任说明不清。风险主要来自服务流程，而不是产品质量。",
  "Verify refund processor status, provide safe payment confirmation language, clarify whether return is required, and escalate due to repeated delay.": "核实退款处理状态，使用安全的付款确认措辞，明确是否需要退货，并因多次延误进行升级处理。",
  "Do not request full payment card info.": "不要要求客户提供完整银行卡信息。",
  "Escalate to finance and manager due to repeated missed expectation.": "由于多次未满足客户预期，需要升级到财务和经理。",
  "Finance Verification": "财务核实",
  "Hi Rebecca, I’m sorry this has taken longer than expected. I’m checking the refund transaction status and the return requirement now so we can give you one clear answer. For security, I won’t ask you to send full card details, but I can confirm the refund status and next step as soon as finance verifies it.": "Hi Rebecca，很抱歉这件事比预期花了更久。我正在核实退款交易状态和是否需要退货，这样我们可以给你一个明确答复。出于安全原因，我不会要求你提供完整银行卡信息，但财务确认后，我会尽快告知退款状态和下一步。",

  "Customer sent photos showing a damaged outdoor table and packaging.": "客户发送照片，显示户外桌子和包装损坏。",
  "SMS includes photos of a white table with broken pieces and visibly torn packaging. Order is linked to Warehouse NJ and Supplier C. Customer likely needs replacement or refund options.": "短信包含白色桌子破损和包装明显撕裂的照片。订单关联 NJ 仓库和 Supplier C。客户可能需要换货或退款选项。",
  "Likely transit damage or insufficient packaging protection for table corners.": "可能是运输损坏，或桌角包装保护不足。",
  "Offer replacement table or replacement panel if part is separable; no return until carrier claim and warehouse review are complete.": "如果零件可拆分，提供整桌更换或替换面板；在承运商索赔和仓库复查完成前不要要求客户退回。",
  "Photos show packaging damage; carrier claim likely.": "照片显示包装损坏，可能需要发起承运商索赔。",
  "Check if replacement tabletop/panel is available.": "检查是否有替换桌面/面板库存。",
  "Damage Claim Review": "损坏索赔审核",
  "Hi Tanya, thank you for sending the photos. I’m sorry the table arrived damaged. We can use these photos to open a damage claim and arrange the fastest replacement option. You do not need to discard anything yet; I’ll confirm the next step after our warehouse reviews the photos.": "Hi Tanya，谢谢你发送照片。很抱歉桌子到货时已经损坏。我们可以用这些照片发起损坏索赔，并安排最快的替换方案。请先不要丢弃任何东西，仓库查看照片后我会确认下一步。",

  "Customer wants a refund because the ordered color is unavailable and they do not want a substitute.": "客户因为订购颜色无货而要求退款，并且不接受替代颜色。",
  "Rhonda references Amazon order 112-6738726-4889836 and says Customer Excellence informed her the selected color is unavailable. She explicitly refuses another color and requests a refund.": "Rhonda 提供 Amazon 订单 112-6738726-4889836，并表示 Customer Excellence 已通知她所选颜色无货。她明确拒绝其他颜色并要求退款。",
  "Inventory availability mismatch between marketplace listing and fulfillment inventory.": "平台商品 listing 与履约库存之间存在可售库存不一致。",
  "Cancel unfulfilled order and initiate refund through Amazon/marketplace workflow. Confirm no alternate color will be sent.": "取消未履约订单，并通过 Amazon/平台流程发起退款。确认不会发送替代颜色。",
  "Check Amazon refund workflow; do not offer alternate color again.": "检查 Amazon 退款流程，不要再次提供替代颜色。",
  "Repeated messages indicate response urgency.": "客户重复发送消息，说明回复紧急。",
  "Marketplace Refund": "平台退款",
  "Hi Rhonda, thank you for confirming. Since the color you ordered is unavailable and you do not want another color, we’ll move this toward cancellation and refund rather than sending a substitute. I’ll confirm once the marketplace refund step is completed.": "Hi Rhonda，谢谢你确认。由于你订购的颜色没有库存，并且你不想换其他颜色，我们会改为取消订单并退款，而不是发送替代颜色。平台退款步骤完成后我会通知你。",
  "Hi Elena, I’m sorry the chair arrived that way, especially with your plans this weekend. We found your order #4821 and can ship a replacement leg for the Harborview chair right away. You do not need to return the damaged part. I’ll send the replacement request to our NJ warehouse today and follow up with tracking as soon as it is created.": "Hi Elena，很抱歉椅子送达时出现这种情况，尤其你们本来计划周末使用。我们已经找到你的订单 #4821，可以马上为 Harborview 椅子补寄替换椅腿。损坏零件无需退回。我今天会把补发请求发送给 NJ 仓库，生成物流后第一时间跟进。",
  "Thanks for flagging this. We can send the missing screw pack for order #4817 at no cost and you do not need to return anything.": "谢谢你提醒我们。我们可以免费为订单 #4817 补寄缺少的螺丝包，你不需要退回任何东西。",
  "Thanks for sending the photo. Could you also send a quick picture of the label on the cushion packaging? I’ll compare it with your order and make this right.": "谢谢你发送照片。你能再拍一张坐垫包装标签的照片吗？我会把它和你的订单进行对比，并帮你处理好。"
};

function hasChinese(value: string) {
  return /[\u3400-\u9fff]/.test(value);
}

function chooseLanguage(value: string, language: Language) {
  if (language === "zh" && translations[value.trim()]) {
    return translations[value.trim()];
  }

  if (!hasChinese(value) || !value.includes("/")) return value;

  const parts = value.split(/\s*\/\s*/).map((part) => part.trim()).filter(Boolean);
  if (parts.length < 2) return value;

  const chinese = parts.find((part) => hasChinese(part));
  const english = parts.find((part) => !hasChinese(part));

  if (!chinese || !english) return value;
  return language === "zh" ? chinese : english;
}

function applyLanguage(language: Language) {
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  let node = walker.nextNode();

  while (node) {
    nodes.push(node as Text);
    node = walker.nextNode();
  }

  nodes.forEach((textNode) => {
    if (!textNode.textContent) return;
    if (textNode.parentElement?.closest("[data-no-translate]")) return;
    if (!originalText.has(textNode)) {
      originalText.set(textNode, textNode.textContent);
    }

    const source = originalText.get(textNode) || textNode.textContent;
    const nextText = chooseLanguage(source, language);
    if (textNode.textContent !== nextText) {
      textNode.textContent = nextText;
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[placeholder]").forEach((element) => {
    const source = element.dataset.originalPlaceholder || element.placeholder;
    element.dataset.originalPlaceholder = source;
    const nextPlaceholder = chooseLanguage(source, language);
    if (element.placeholder !== nextPlaceholder) {
      element.placeholder = nextPlaceholder;
    }
  });

  document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[data-translate-value='true']").forEach((element) => {
    const source = element.dataset.originalValue || element.value;
    element.dataset.originalValue = source;
    const nextValue = chooseLanguage(source, language);
    if (element.value !== nextValue) {
      element.value = nextValue;
    }
  });

  document.querySelectorAll<HTMLElement>("[aria-label]").forEach((element) => {
    if (element.closest("[data-no-translate]")) return;
    const label = element.getAttribute("aria-label");
    if (!label) return;
    const source = element.dataset.originalAriaLabel || label;
    element.dataset.originalAriaLabel = source;
    const nextLabel = chooseLanguage(source, language);
    if (label !== nextLabel) {
      element.setAttribute("aria-label", nextLabel);
    }
  });
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>("zh");

  useEffect(() => {
    const saved = window.localStorage.getItem(languageStorageKey);
    if (saved === "zh" || saved === "en") {
      setLanguage(saved);
    }
  }, []);

  useEffect(() => {
    applyLanguage(language);
    window.localStorage.setItem(languageStorageKey, language);

    const timer = window.setTimeout(() => applyLanguage(language), 50);
    return () => window.clearTimeout(timer);
  }, [language]);

  useEffect(() => {
    let timer: number | undefined;
    const observer = new MutationObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => applyLanguage(language), 30);
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, [language]);

  const value = useMemo(
    () => ({
      language,
      toggleLanguage: () => setLanguage((current) => (current === "en" ? "zh" : "en"))
    }),
    [language]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }
  return context;
}
