import { NextResponse } from "next/server";
import { oauthNotConfiguredPage } from "./oauth-page";

// Điểm bắt đầu flow đăng nhập GitHub cho Decap CMS (external OAuth provider),
// dùng chung cho cả hai đường dẫn:
//   - /api/auth — đường dẫn chính, Decap gọi khi config.yml có
//     auth_endpoint: api/auth.
//   - /auth — endpoint mặc định của Decap khi config không có auth_endpoint.
// Cả hai đều chuyển popup sang GitHub authorize; GitHub quay lại /api/callback.
export const OAUTH_STATE_COOKIE = "laugame_oauth_state";

export function handleOAuthStart(request: Request): NextResponse {
  const clientId = process.env.OAUTH_GITHUB_CLIENT_ID;
  if (!clientId) {
    // Chưa cấu hình OAuth app trên Vercel: hiện trang giải thích tiếng Việt
    // thay vì 404/500 để quản trị viên biết ngay đang thiếu bước nào.
    return oauthNotConfiguredPage();
  }

  const { origin } = new URL(request.url);
  const state = crypto.randomUUID();

  const authorizeUrl = new URL("https://github.com/login/oauth/authorize");
  authorizeUrl.searchParams.set("client_id", clientId);
  authorizeUrl.searchParams.set("redirect_uri", `${origin}/api/callback`);
  authorizeUrl.searchParams.set("scope", "repo,user");
  authorizeUrl.searchParams.set("state", state);

  const response = NextResponse.redirect(authorizeUrl);
  response.cookies.set(OAUTH_STATE_COOKIE, state, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/api",
    maxAge: 600,
  });
  return response;
}
