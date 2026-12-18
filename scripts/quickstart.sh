#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="127"
SKILL_SLUG="ads-meta-click-to-messenger-funnel"
REPO_URL="https://github.com/vbc-official/ads-meta-click-to-messenger-funnel.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Thông tin Fanpage & Kênh chốt đơn" "ID Fanpage, công cụ quản lý chat (Pancake, Meta Business Suite, Sapo, Chatbot) và đội ngũ trực page."
  printf '  - %s: %s\n' "Sản phẩm & Biên lợi nhuận" "Giá bán trung bình, tỷ lệ chốt đơn (Close Rate) từ tin nhắn và chi phí/tin nhắn tối đa chấp nhận được."
  printf '  - %s: %s\n' "Dữ liệu tin nhắn hiện tại" "Tỷ lệ khách hỏi giá/bom hàng, câu hỏi lặp lại nhiều nhất của khách khi bấm vào quảng cáo."
  printf '  - %s: %s\n' "Nội dung quảng cáo CTM" "Video/ảnh sản phẩm hiện có, ưu đãi mồi (lead magnet/voucher) dùng trong mẫu tin nhắn chào."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Cấu hình chiến dịch Click-to-Messenger chuẩn tối ưu Purchase/Lead qua tin nhắn."
  printf '%s\n' "2. [ ] Bộ mẫu Welcome Message + 3 Quick Replies lọc khách rác theo từng nhóm sản phẩm."
  printf '%s\n' "3. [ ] SOP phản hồi inbox 3 phút đầu và quy trình gắn tag đồng bộ CAPI về Meta."
  printf '%s\n' "4. [ ] Bảng tính theo dõi phễu CTM: CPM -> CTR -> Cost/Msg -> Qualified Rate -> Close Rate -> Real CPA."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
