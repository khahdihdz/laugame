import { handleOAuthStart } from "@/lib/oauth-auth";

// Endpoint đăng nhập mặc định của Decap CMS: khi config.yml không khai
// auth_endpoint, Decap mở popup tới {base_url}/auth?provider=github
// &site_id=<host>&scope=repo. Route này chạy cùng logic với /api/auth
// (lib/oauth-auth.ts) để URL mặc định đó không 404, kể cả khi trình duyệt
// còn cache config.yml cũ.
export const dynamic = "force-dynamic";

export const GET = handleOAuthStart;
