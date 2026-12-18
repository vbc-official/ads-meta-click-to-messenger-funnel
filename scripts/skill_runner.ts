import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "127",
  "slug": "ads-meta-click-to-messenger-funnel",
  "title": "Tối ưu phễu Meta Click-to-Messenger thu tin nhắn chốt đơn",
  "description": "Thiết kế toàn diện chiến dịch Meta Click-to-Messenger (CTM) từ chọn mục tiêu tối ưu hội thoại/mua hàng qua tin nhắn, kịch bản Welcome Message lọc khách rác đến đồng bộ Purchase Event về Meta CAPI.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Thông tin Fanpage & Kênh chốt đơn",
      "detail": "ID Fanpage, công cụ quản lý chat (Pancake, Meta Business Suite, Sapo, Chatbot) và đội ngũ trực page."
    },
    {
      "field": "Sản phẩm & Biên lợi nhuận",
      "detail": "Giá bán trung bình, tỷ lệ chốt đơn (Close Rate) từ tin nhắn và chi phí/tin nhắn tối đa chấp nhận được."
    },
    {
      "field": "Dữ liệu tin nhắn hiện tại",
      "detail": "Tỷ lệ khách hỏi giá/bom hàng, câu hỏi lặp lại nhiều nhất của khách khi bấm vào quảng cáo."
    },
    {
      "field": "Nội dung quảng cáo CTM",
      "detail": "Video/ảnh sản phẩm hiện có, ưu đãi mồi (lead magnet/voucher) dùng trong mẫu tin nhắn chào."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Cấu hình mục tiêu chiến dịch và sự kiện tối ưu CTM",
      "actions": [
        "Chọn mục tiêu Engagement (hoặc Sales nếu đã tích hợp CAPI Purchase qua tin nhắn), Conversion Location = Messaging Apps (Messenger).",
        "Nếu có >= 50 đơn chốt qua inbox/tuần đã bắn về Meta, chuyển Performance Goal sang Maximize number of purchases thay vì Conversations."
      ]
    },
    {
      "stepTitle": "Thiết kế Message Template (Mẫu tin nhắn chào) lọc khách chất lượng",
      "actions": [
        "Thay câu hỏi mặc định 'Tôi có thể giúp gì cho bạn?' bằng 3 nút Quick Replies gắn thẳng nhu cầu: [Xem bảng giá & Ưu đãi], [Tư vấn theo tình trạng], [Đặt lịch/Đặt hàng ngay].",
        "Đính kèm thông tin khoảng giá hoặc điều kiện sản phẩm ngay trong Welcome Message để loại bỏ tệp khách tò mò không đủ khả năng chi trả."
      ]
    },
    {
      "stepTitle": "Xây dựng kịch bản phản hồi 3 phút đầu (Speed-to-Lead)",
      "actions": [
        "Thiết lập Auto-reply tức thì (< 5 giây) xác nhận đã nhận tin nhắn, gửi kèm ảnh/video thực tế hoặc bảng size/bảng giá tóm tắt.",
        "Đặt SLA cho nhân viên tư vấn tiếp nhận trong <= 3 phút và hỏi 1 câu phân loại nhu cầu thay vì gửi đoạn văn dài."
      ]
    },
    {
      "stepTitle": "Tích hợp bắn sự kiện chuyển đổi (CAPI Messaging) về Meta",
      "actions": [
        "Kết nối CRM/Pancake với Meta Conversions API để tự động gửi sự kiện Lead (khi khách để lại SĐT) và Purchase (khi tạo đơn thành công kèm giá trị VND).",
        "Gắn nhãn phân loại chất lượng hội thoại (Khách tiềm năng, Đã mua, Spam) để tạo Custom Audience loại trừ và tệp Lookalike khách mua thật."
      ]
    },
    {
      "stepTitle": "Đo lường hiệu quả phễu CTM theo CPA đơn hàng thực",
      "actions": [
        "Theo dõi chỉ số Cost per Qualified Conversation (chi phí/tin nhắn có SĐT hoặc hỏi đúng nhu cầu) thay vì chỉ nhìn Cost per Message.",
        "Tối ưu khung giờ chạy (Ad Scheduling theo giờ trực của đội Sale nếu chạy Lifetime Budget) để tránh rớt đơn ban đêm."
      ]
    }
  ],
  "rules": [
    "CPA thực tế qua tin nhắn = Chi phí tin nhắn / Tỷ lệ chốt đơn (Close Rate). Ví dụ: Tin nhắn 25.000đ, Close Rate 20% -> CPA = 125.000đ.",
    "Tỷ lệ tin nhắn chất lượng mục tiêu (Qualified Lead Rate) >= 40% trên tổng số Messaging Conversations Started.",
    "Tốc độ phản hồi (Response Time) <= 3 phút giúp tăng tỷ lệ chốt đơn cao hơn 2x-3x so với phản hồi sau 30 phút."
  ],
  "pitfalls": [
    "Chỉ tối ưu Conversations mà không tích hợp CAPI đơn hàng, khiến AI của Meta tìm toàn người thích nhắn tin dạo nhưng không mua.",
    "Để mẫu tin nhắn chào mặc định 'Hi! Please let us know how we can help you' bằng tiếng Anh hoặc quá chung chung.",
    "Chạy quảng cáo CTM 24/7 nhưng không có trực page hoặc chatbot thu SĐT ban đêm, gây lãng phí 25%-30% ngân sách."
  ],
  "checklist": [
    "Cấu hình chiến dịch Click-to-Messenger chuẩn tối ưu Purchase/Lead qua tin nhắn.",
    "Bộ mẫu Welcome Message + 3 Quick Replies lọc khách rác theo từng nhóm sản phẩm.",
    "SOP phản hồi inbox 3 phút đầu và quy trình gắn tag đồng bộ CAPI về Meta.",
    "Bảng tính theo dõi phễu CTM: CPM -> CTR -> Cost/Msg -> Qualified Rate -> Close Rate -> Real CPA."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
