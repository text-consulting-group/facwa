# auth.md — Agent Registration for facwa.kr

You are an agent. This service supports **agentic registration**: discover → register → authorize → exchange for an access token → call the API → handle revocation. Follow the steps in order.

**Current state**: facwa.kr runs no OAuth authorization server. Registration is **not required** — agents access all public archive content anonymously, with no credentials, tokens, or claim ceremony. The steps below describe this anonymous path; the `agent_auth` block and `register_uri` are declared for parsers, and every value is a real URL.

## Step 1 — Discover

The Protected Resource Metadata (RFC 9728) at `/.well-known/oauth-protected-resource` is the authoritative source for this resource: it declares an empty `authorization_servers` list and no bearer methods, because the service runs no authorization server. No Authorization Server metadata (`/.well-known/oauth-authorization-server`) exists. Additional machine-readable resources:

- [API catalog](https://facwa.kr/.well-known/api-catalog) (RFC 9727 linkset)
- [llms.txt](https://facwa.kr/llms.txt)
- [sitemap](https://facwa.kr/sitemap.xml)
- [robots.txt](https://facwa.kr/robots.txt)

The `agent_auth` block (self-contained — anonymous method only):

```json
{
  "agent_auth": {
    "skill": "https://facwa.kr/auth.md",
    "register_uri": "https://facwa.kr/auth.md",
    "identity_types_supported": ["anonymous"],
    "anonymous": {
      "credential_types_supported": [],
      "claim_uri": "https://facwa.kr/auth.md"
    }
  }
}
```

## Step 2 — Register

**anonymous** — there is no registration step. Do not send a registration request: no account is created, no identity is collected, and `POST /agent/identity` is not offered. The `register_uri` in the `agent_auth` block above is this document, which is the authoritative registration guide for this service.

## Step 3 — Authorize

No authorization step. Archive pages and the public inquiry endpoint require no credentials — do not send `Authorization` headers.

## Step 4 — Exchange

No token exchange. There is no `token_endpoint`, and no `identity_assertion` is issued. Skip this step.

## Step 5 — Use the access token

There is no access token. Read the archive directly: HTML pages at their canonical URLs, machine-readable summaries at [llms.txt](https://facwa.kr/llms.txt) and [sitemap.xml](https://facwa.kr/sitemap.xml).

## Revocation

Nothing to revoke — no tokens or registrations exist. Respect `robots.txt` and the `Content-Signal` policy (`ai-train=yes, search=yes, ai-input=yes`).
