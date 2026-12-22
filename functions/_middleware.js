// Markdown for Agents — Accept: text/markdown 콘텐츠 협상 (agent-readiness §5).
// 요청에 Accept: text/markdown 이 있으면 같은 경로의 마크다운 산출물(index.md)을
// text/markdown 으로 반환하고, HTML·마크다운 양쪽 응답에 Vary: Accept 를 붙인다.

function withVaryAccept(res) {
  const headers = new Headers(res.headers);
  const vary = headers.get("Vary");
  if (!vary) {
    headers.set("Vary", "Accept");
  } else if (!vary.toLowerCase().includes("accept")) {
    headers.set("Vary", `${vary}, Accept`);
  }
  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers,
  });
}

export async function onRequest(context) {
  const { request, next, env } = context;
  const accept = request.headers.get("Accept") || "";

  if (accept.includes("text/markdown")) {
    const url = new URL(request.url);
    const mdPath = url.pathname.endsWith("/")
      ? `${url.pathname}index.md`
      : `${url.pathname}/index.md`;
    try {
      const md = await env.ASSETS.fetch(new URL(mdPath, url.origin));
      if (md.ok) {
        const headers = new Headers(md.headers);
        headers.set("Content-Type", "text/markdown; charset=utf-8");
        return withVaryAccept(
          new Response(md.body, { status: 200, headers })
        );
      }
    } catch (_) {
      // 마크다운 산출물이 없으면 HTML로 폴백
    }
  }

  return withVaryAccept(await next());
}
