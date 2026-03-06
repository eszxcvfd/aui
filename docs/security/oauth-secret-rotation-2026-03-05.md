# OAuth Secret Rotation Runbook (2026-03-05)

## Mục tiêu
- Xử lý sự cố lộ OAuth client secret trong workspace local.
- Đảm bảo toàn bộ luồng setup dùng env vars, không lưu file secret export trong repo.

## Timeline
- 2026-03-05: phát hiện file export OAuth chứa `client_secret` trong thư mục `docs/`.
- 2026-03-05: file được quarantine sang vùng ignore local (`aui-app/secrets/quarantine/`).
- 2026-03-05: bổ sung guardrails (`.gitignore` + `npm run scan:secrets`).
- 2026-03-06: xác minh lại không còn `client_secret_*.json` dưới `docs/`; secret scan pass clean.

## Rotation Checklist (bắt buộc)
1. Vào Google Cloud Console > APIs & Services > Credentials.
2. Tạo OAuth Client Secret mới cho cùng OAuth Client ID.
3. Cập nhật các biến môi trường:
   - `AUTH_GOOGLE_SECRET` trong local (`.env.local`)
   - `AUTH_GOOGLE_SECRET` trong môi trường deploy (Vercel/Render).
4. Thu hồi/xóa secret cũ trong Google Cloud Console.
5. Restart các deployment sử dụng OAuth.
6. Xác minh đăng nhập Google callback hoạt động bình thường.

## Verification
- Chạy `npm run scan:secrets` và đảm bảo không có phát hiện mới.
- Xác minh không còn file `client_secret_*.json` dưới cây `docs/`.

## Trạng thái hiện tại
- Guardrails repository đã áp dụng và đang hoạt động.
- Rotation thực tế cần owner có quyền trên Google Cloud thực hiện theo checklist ở trên.

