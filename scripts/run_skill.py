#!/usr/bin/env python3
"""Python runner and input validator for ads-meta-click-to-messenger-funnel."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
