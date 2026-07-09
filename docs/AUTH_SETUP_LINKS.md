# AUTH SETUP LINKS

File này dùng để mở từng trang đăng nhập/lấy token cho bộ nền tảng AppWeb Template.

Lưu ý quan trọng:

- Không commit token/key thật lên GitHub.
- Không gửi token/key qua chat công khai.
- Token thật nên lưu trong `.env.local` trên máy hoặc trong biến môi trường của Netlify/GitHub.
- File này chỉ lưu link, biến cần chuẩn bị và checklist.

## 1. GitHub

Mục đích:

- Lưu mã nguồn.
- Push code.
- Tạo repo template.
- Kết nối Netlify deploy từ GitHub.

Link:

- Đăng nhập GitHub: https://github.com/login
- Tạo Personal Access Token: https://github.com/settings/tokens
- Fine-grained token: https://github.com/settings/personal-access-tokens
- GitHub CLI login docs: https://docs.github.com/en/github-cli/github-cli/quickstart

Biến cần lưu nếu dùng token:

```env
GITHUB_TOKEN=
GITHUB_OWNER=
GITHUB_REPO=
```

Quyền token gợi ý:

- Repo cá nhân: quyền repository cần thiết.
- Nếu dùng fine-grained token: chọn đúng repo, cấp quyền Contents read/write.

Checklist:

- [ ] Đăng nhập GitHub
- [ ] Tạo repo dự án
- [ ] Tạo token nếu cần
- [ ] Lưu token vào `.env.local` hoặc biến môi trường

## 2. Netlify

Mục đích:

- Deploy frontend React/PWA.
- Tạo site demo.
- Tự deploy khi GitHub có update.

Link:

- Đăng nhập Netlify: https://app.netlify.com/login
- Netlify user applications/token: https://app.netlify.com/user/applications
- Netlify docs - Personal Access Token: https://docs.netlify.com/api-and-cli-guides/api-guides/get-started-with-api/
- Netlify CLI docs: https://docs.netlify.com/api-and-cli-guides/cli-guides/get-started-with-cli/

Biến cần lưu:

```env
NETLIFY_AUTH_TOKEN=
NETLIFY_SITE_ID=
NETLIFY_TEAM_ID=
```

Checklist:

- [ ] Đăng nhập Netlify
- [ ] Kết nối GitHub
- [ ] Tạo site
- [ ] Tạo Personal Access Token nếu cần deploy bằng CLI/API
- [ ] Lưu token vào `.env.local` hoặc Netlify environment variables

## 3. Cloudflare

Mục đích:

- Quản lý domain/DNS.
- SSL.
- Cache/security cơ bản.
- Có thể mở rộng Cloudflare R2/Workers sau này.

Link:

- Đăng nhập Cloudflare: https://dash.cloudflare.com/login
- API Tokens: https://dash.cloudflare.com/profile/api-tokens
- Cloudflare docs - Create API token: https://developers.cloudflare.com/fundamentals/api/get-started/create-token/
- Cloudflare account tokens: https://developers.cloudflare.com/fundamentals/api/get-started/account-owned-tokens/
- Cloudflare Pages API token docs: https://developers.cloudflare.com/pages/configuration/api/

Biến cần lưu:

```env
CLOUDFLARE_API_TOKEN=
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_ZONE_ID=
CLOUDFLARE_DOMAIN=
```

Quyền token gợi ý:

- DNS edit cho domain cần quản lý.
- Zone read.
- Nếu dùng Pages/Workers/R2 thì cấp thêm đúng quyền đó, không cấp toàn quyền nếu chưa cần.

Checklist:

- [ ] Đăng nhập Cloudflare
- [ ] Thêm domain nếu chưa có
- [ ] Lấy Zone ID
- [ ] Lấy Account ID
- [ ] Tạo API token giới hạn quyền
- [ ] Lưu token vào `.env.local` hoặc biến môi trường

## 4. OpenAI/Gemini, nếu dùng AI

Mục đích:

- Tự động tạo nội dung.
- Tóm tắt dữ liệu.
- Sinh báo cáo.
- Gợi ý thao tác trong app.

Link:

- OpenAI Platform: https://platform.openai.com/
- OpenAI API Keys: https://platform.openai.com/api-keys
- Google AI Studio/Gemini: https://aistudio.google.com/

Biến cần lưu:

```env
OPENAI_API_KEY=
GEMINI_API_KEY=
```

Checklist:

- [ ] Tạo API key nếu cần AI
- [ ] Đặt giới hạn billing/budget
- [ ] Không đưa API key vào frontend nếu chưa có backend bảo vệ

## 5. File `.env.local` gợi ý

Tạo file `.env.local` ở máy local nếu cần, nhưng không commit lên GitHub.

```env
# GitHub
GITHUB_TOKEN=
GITHUB_OWNER=
GITHUB_REPO=

# Netlify
NETLIFY_AUTH_TOKEN=
NETLIFY_SITE_ID=
NETLIFY_TEAM_ID=

# Cloudflare
CLOUDFLARE_API_TOKEN=
CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_ZONE_ID=
CLOUDFLARE_DOMAIN=

# AI optional
OPENAI_API_KEY=
GEMINI_API_KEY=

# Frontend -> Cloudflare Worker backend
VITE_API_URL=
```

## 6. Thứ tự xác thực nên làm

1. GitHub
2. Netlify
3. Cloudflare (Workers/D1/R2)
4. OpenAI/Gemini nếu cần AI

