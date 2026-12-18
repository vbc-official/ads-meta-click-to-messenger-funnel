# Tối ưu phễu Meta Click-to-Messenger thu tin nhắn chốt đơn

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-meta-click-to-messenger-funnel` | **Giấy phép:** MIT

Thiết kế toàn diện chiến dịch Meta Click-to-Messenger (CTM) từ chọn mục tiêu tối ưu hội thoại/mua hàng qua tin nhắn, kịch bản Welcome Message lọc khách rác đến đồng bộ Purchase Event về Meta CAPI.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tối ưu phễu Meta Click-to-Messenger thu tin nhắn chốt đơn** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Doanh nghiệp bán hàng tư vấn cao (thời trang thiết kế, thẩm mỹ, nội thất, khóa học, B2C giá trị cao) chốt đơn qua inbox Fanpage.
- Chi phí trên mỗi tin nhắn (Cost per Messaging Conversation Started) rẻ nhưng tỷ lệ tin nhắn rác, hỏi giá rồi im lặng quá cao.
- Cần kết nối dữ liệu chốt đơn từ Pancake/Haravan/Sapo ngược về Meta để thuật toán học đúng chân dung người mua thay vì người chỉ thích nhắn tin.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-meta-click-to-messenger-funnel` để thực hiện: Tối ưu phễu Meta Click-to-Messenger thu tin nhắn chốt đơn."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tối ưu phễu Meta Click-to-Messenger thu tin nhắn chốt đơn."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tối ưu phễu Meta Click-to-Messenger thu tin nhắn chốt đơn."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Cơ chế tối ưu Meta Messaging Ads: Conversations, Leads, và Maximize Purchase via Messaging (Messaging Purchase Optimization).
- Meta Business Messaging & Conversions API for Business Messaging (gửi sự kiện Purchase/Lead kèm ctwa_clid hoặc page_scoped_user_id).
- Quy định 24-hour Messaging Window của Meta Messenger Platform đối với tin nhắn phản hồi và chăm sóc khách hàng.

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Thông tin Fanpage & Kênh chốt đơn** | ID Fanpage, công cụ quản lý chat (Pancake, Meta Business Suite, Sapo, Chatbot) và đội ngũ trực page. |
| **Sản phẩm & Biên lợi nhuận** | Giá bán trung bình, tỷ lệ chốt đơn (Close Rate) từ tin nhắn và chi phí/tin nhắn tối đa chấp nhận được. |
| **Dữ liệu tin nhắn hiện tại** | Tỷ lệ khách hỏi giá/bom hàng, câu hỏi lặp lại nhiều nhất của khách khi bấm vào quảng cáo. |
| **Nội dung quảng cáo CTM** | Video/ảnh sản phẩm hiện có, ưu đãi mồi (lead magnet/voucher) dùng trong mẫu tin nhắn chào. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Thông tin Fanpage & Kênh chốt đơn": "<ID Fanpage, công cụ quản lý chat (Pancake, Meta >",
  "Sản phẩm & Biên lợi nhuận": "<Giá bán trung bình, tỷ lệ chốt đơn (Close Rate) >",
  "Dữ liệu tin nhắn hiện tại": "<Tỷ lệ khách hỏi giá/bom hàng, câu hỏi lặp lại nh>",
  "Nội dung quảng cáo CTM": "<Video/ảnh sản phẩm hiện có, ưu đãi mồi (lead mag>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Cấu hình mục tiêu chiến dịch và sự kiện tối ưu CTM
  - Chọn mục tiêu Engagement (hoặc Sales nếu đã tích hợp CAPI Purchase qua tin nhắn), Conversion Location = Messaging Apps (Messenger).
  - Nếu có >= 50 đơn chốt qua inbox/tuần đã bắn về Meta, chuyển Performance Goal sang Maximize number of purchases thay vì Conversations.

### Bước 2: Thiết kế Message Template (Mẫu tin nhắn chào) lọc khách chất lượng
  - Thay câu hỏi mặc định 'Tôi có thể giúp gì cho bạn?' bằng 3 nút Quick Replies gắn thẳng nhu cầu: [Xem bảng giá & Ưu đãi], [Tư vấn theo tình trạng], [Đặt lịch/Đặt hàng ngay].
  - Đính kèm thông tin khoảng giá hoặc điều kiện sản phẩm ngay trong Welcome Message để loại bỏ tệp khách tò mò không đủ khả năng chi trả.

### Bước 3: Xây dựng kịch bản phản hồi 3 phút đầu (Speed-to-Lead)
  - Thiết lập Auto-reply tức thì (< 5 giây) xác nhận đã nhận tin nhắn, gửi kèm ảnh/video thực tế hoặc bảng size/bảng giá tóm tắt.
  - Đặt SLA cho nhân viên tư vấn tiếp nhận trong <= 3 phút và hỏi 1 câu phân loại nhu cầu thay vì gửi đoạn văn dài.

### Bước 4: Tích hợp bắn sự kiện chuyển đổi (CAPI Messaging) về Meta
  - Kết nối CRM/Pancake với Meta Conversions API để tự động gửi sự kiện Lead (khi khách để lại SĐT) và Purchase (khi tạo đơn thành công kèm giá trị VND).
  - Gắn nhãn phân loại chất lượng hội thoại (Khách tiềm năng, Đã mua, Spam) để tạo Custom Audience loại trừ và tệp Lookalike khách mua thật.

### Bước 5: Đo lường hiệu quả phễu CTM theo CPA đơn hàng thực
  - Theo dõi chỉ số Cost per Qualified Conversation (chi phí/tin nhắn có SĐT hoặc hỏi đúng nhu cầu) thay vì chỉ nhìn Cost per Message.
  - Tối ưu khung giờ chạy (Ad Scheduling theo giờ trực của đội Sale nếu chạy Lifetime Budget) để tránh rớt đơn ban đêm.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- CPA thực tế qua tin nhắn = Chi phí tin nhắn / Tỷ lệ chốt đơn (Close Rate). Ví dụ: Tin nhắn 25.000đ, Close Rate 20% -> CPA = 125.000đ.
- Tỷ lệ tin nhắn chất lượng mục tiêu (Qualified Lead Rate) >= 40% trên tổng số Messaging Conversations Started.
- Tốc độ phản hồi (Response Time) <= 3 phút giúp tăng tỷ lệ chốt đơn cao hơn 2x-3x so với phản hồi sau 30 phút.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chỉ tối ưu Conversations mà không tích hợp CAPI đơn hàng, khiến AI của Meta tìm toàn người thích nhắn tin dạo nhưng không mua.
- [!] Để mẫu tin nhắn chào mặc định 'Hi! Please let us know how we can help you' bằng tiếng Anh hoặc quá chung chung.
- [!] Chạy quảng cáo CTM 24/7 nhưng không có trực page hoặc chatbot thu SĐT ban đêm, gây lãng phí 25%-30% ngân sách.

### Checklist đầu ra bắt buộc
- [ ] Cấu hình chiến dịch Click-to-Messenger chuẩn tối ưu Purchase/Lead qua tin nhắn.
- [ ] Bộ mẫu Welcome Message + 3 Quick Replies lọc khách rác theo từng nhóm sản phẩm.
- [ ] SOP phản hồi inbox 3 phút đầu và quy trình gắn tag đồng bộ CAPI về Meta.
- [ ] Bảng tính theo dõi phễu CTM: CPM -> CTR -> Cost/Msg -> Qualified Rate -> Close Rate -> Real CPA.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-meta-click-to-messenger-funnel.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-meta-click-to-messenger-funnel` (Windows) hoặc `~/.gemini/config/plugins/ads-meta-click-to-messenger-funnel` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-meta-click-to-messenger-funnel/` vào `.agents/skills/ads-meta-click-to-messenger-funnel` hoặc `.claude/skills/ads-meta-click-to-messenger-funnel`.

### Cấu trúc tệp trong Repository
```text
ads-meta-click-to-messenger-funnel/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-meta-click-to-messenger-funnel/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
