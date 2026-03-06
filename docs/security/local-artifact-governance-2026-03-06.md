# Local Artifact Governance Policy (Story 1.1 - bd-yab.9)

Date: 2026-03-06

## Mục tiêu
- Ngăn commit nhầm các artifact local, tạm thời, hoặc nhạy cảm.
- Làm rõ file nào là local-only và lý do tồn tại.

## Local-Only Artifacts (đã govern)
- `test-env.js`
  - Purpose: helper local cho test/runtime debugging.
  - Policy: không commit; được ignore bởi `.gitignore` (`/test-env.js`).

- `beads_report_*.md`
  - Purpose: báo cáo tạm thời do tooling/triage tạo trong phiên làm việc.
  - Policy: không commit; được ignore bởi `.gitignore` (`/beads_report_*.md`).

- `aui-app/secrets/quarantine/client_secret_*.json`
  - Purpose: quarantine local cho credential export đã bị lộ, phục vụ xử lý incident.
  - Policy: không commit; được ignore bởi `.gitignore` (`/aui-app/secrets/`, `**/client_secret_*.json`, `**/*apps.googleusercontent.com.json`).

## Team Convention
1. Mọi file local-only mới phải có rule ignore rõ ràng trong `.gitignore` trước khi dùng.
2. Nếu artifact có yếu tố bảo mật, bắt buộc thêm mô tả ngắn vào tài liệu này (owner + mục đích + đường dẫn).
3. Trước handoff, chạy:
   - `npm run scan:secrets`
   - `git status --porcelain --ignored`
   để bảo đảm không còn sensitive/temp artifacts ở trạng thái unmanaged.

