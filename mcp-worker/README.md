# Trace Logos MCP

A Streamable HTTP MCP server on Cloudflare Workers. Search reads the live `logos.json` and `emoji.json` feeds on GitHub Pages with a short cache. In production, the Supabase bridge stores accounts, usage, and feedback.

## Personal workspace

Apply `20261215060000_trace_mcp_workspace.sql`, deploy the Supabase `trace-mcp` function, then deploy the Worker. Publish the account template and modules together so the image policy allows signed previews. The cabinet calls `/billing/workspace` with its session and proof. Only the server selects the account and whether the caller is an MCP agent. Keep the bridge secret and service role key off the client.

Plus and Pro store collection references in Postgres. Sharing on Pro uses single-use codes valid for 24 hours. An accepted code grants read-only access to one collection until revoked or the owner's Pro access ends. Search history is opt-in and limited to 500 phrases over 30 days. Statistics use charged deliveries independently. Agent access to collections and the SVG library is off by default and controlled separately.

The private `trace-private-svg` bucket stores only validated, compacted SVGs. Never log signed URLs. The cabinet can preview and delete files. MCP can only search and request five-minute links. To review prioritized feedback, select from `public.trace_mcp_queue` as an administrator. Set `resolved_at` on the corresponding `public.trace_mcp_feedback` row when resolved. Run `supabase/functions/trace-mcp/workspace_test.sql` against a migrated database to exercise permissions and expiry in a transaction that rolls back.

## Local verification

From this directory, run `npm ci`, `npm run check` and `npm run dev`. Connect to `http://localhost:8787/mcp` over Streamable HTTP. To list tools with MCP Inspector:

```sh
npx @modelcontextprotocol/inspector --cli http://localhost:8787/mcp --transport http --method tools/list
```

Search accepts up to twelve names and returns catalog IDs. To receive artwork, use authenticated delivery. Use `limit: 1` for exact names, and `includeVariants: true` when you also need alternate artwork. Use `get_assets_batch` for several known IDs. Use `get_asset` with `embed: true` to receive one file as an MCP resource. SVG logos without a catalog PNG use the existing website raster output. Embedded SVGs must pass safety checks, including a ban on external resource references. Unembeddable SVGs can be displayed as external images using the returned URL.

## GitHub and Cloudflare

1. Enable the account's `workers.dev` subdomain in Cloudflare Workers & Pages and keep the account on the Workers Free plan.
2. In the GitHub repository, add a restricted Workers deployment API token to Actions secrets as `CLOUDFLARE_API_TOKEN`. Set `CLOUDFLARE_ACCOUNT_ID` as an Actions variable. Scope the token to the intended account.
3. The `Deploy Trace Logos MCP` workflow deploys on a relevant push to `main` and can also run manually. Verify the deployed endpoint with Inspector. GitHub Pages continues to publish the website separately.
4. Set `endpoint` in `mcp/config.json` to the verified HTTPS URL, run `npm run build` from the repository root, and publish the site using its existing scheduled-post hold procedure. The Worker accepts both the root URL and `/mcp`.

For a future subdomain, attach it to the Worker through **Settings → Domains & Routes → Add → Custom Domain** once its zone is available in Cloudflare and the domain is approved. Verify HTTPS and tool calls on the new hostname before replacing `endpoint` and rebuilding the website. Retain the `workers.dev` route for existing configurations during migration.

## Sign-in and Free allowance

Production uses Telegram Login when `MCP_AUTH_PROVIDER=telegram`. The client discovers OAuth on the Worker and receives a token after the user approves the connection and signs in through Telegram. `get_usage` shows the shared allowance for that Telegram account across clients. Free renews per month, with the reset date based on the first connection. Paid periods are accepted only from a trusted backend after a successful charge. The same catalog variant is charged at most once in 24 hours, across formats and agents.

1. In BotFather → Login Widget, add `https://mcp.tlgo.workers.dev/oauth/telegram/callback` to the bot's Redirect URIs. Set `TELEGRAM_CLIENT_ID` in the Worker config and store the OAuth Client Secret as the Worker secret `TELEGRAM_CLIENT_SECRET`.

The Supabase `trace-mcp` function sends admin notices to the private Telegram chat configured as `TRACE_MCP_ADMIN_CHAT_ID`, falling back to an existing private `CHAT_ID`. For channel notices, apply migration `20261211210000_trace_mcp_channel_notifications.sql`, set `TRACE_MCP_CHANNEL` to the channel's numeric ID or `@username`, add the bot as a channel administrator, and include `chat_member` in the Telegram webhook's allowed updates alongside the existing update types. A channel notice is sent once per linked account for the configured channel.
2. Bind KV as `OAUTH_KV` for MCP tokens and consent, and bind D1 as `MCP_USAGE` for the allowance. Apply the Worker migrations before requiring login.
3. Set `MCP_AUTH_PROVIDER=telegram` in the Worker config and deploy the Worker. Run `codex mcp login trace-logos` for a client configured with `https://mcp.tlgo.workers.dev/`. Verify the Telegram redirect, return to the client, SVG delivery and `get_usage`. The website has a separate release.

### Telegram welcome message

Production receives Telegram updates at the Supabase Edge Function `trace-mcp/webhook`, with `allowed_updates: ["callback_query", "message", "chat_member"]` and `TRACE_MCP_WEBHOOK_SECRET`. The bot token `TRACE_MCP_BOT_TOKEN` must belong to the same bot as the Telegram OAuth client. Apply `20261211200000_trace_mcp_periods.sql` before using the function. The Worker uses `TRACE_MCP_BRIDGE_URL` and the shared `TRACE_MCP_BRIDGE_SECRET` to initialize accounts and look up or charge the shared Postgres allowance. The first successful connection and private `/start` open the same menu. Buttons edit the menu message in place.

### Email OTP preview

The existing Supabase preview uses `MCP_AUTH_REQUIRED=true` and `/oauth/consent`. In that mode `/account` shows the same balance as `get_usage`.

1. Use a Supabase Auth project dedicated to Trace Logos MCP. In its OAuth Server settings, enable OAuth 2.1 and dynamic client registration. Set the Site URL to the Worker origin and the authorization path to `/oauth/consent`. Enable asymmetric JWT signing, use the email OTP template with `{{ .Token }}`, and configure SMTP before live testing.
2. On that Auth project, apply the local `supabase/migrations/20261211120000_trace_mcp_token_audience.sql` hook. Enable it as the Custom Access Token hook. It assigns OAuth tokens the exact MCP audience, including the final slash. Browser login tokens keep the standard Supabase audience. If you use another Worker URL, update the hook audience to match.
3. Create and bind a D1 database as `MCP_USAGE`, then apply the migrations in `mcp-worker/migrations`. Bind `MCP_SIGN_IN_LIMIT` at 6 attempts per minute. Configure `MCP_RESOURCE` with the canonical root URL, `SUPABASE_AUTH_URL` with the issuer URL ending in `/auth/v1`, and `SUPABASE_PUBLISHABLE_KEY` with the project's publishable key. The Worker does not need a Supabase service-role key. For signup protection, enable Turnstile in Supabase Auth and set `MCP_TURNSTILE_SITE_KEY` to the corresponding public site key.
4. Preview the authenticated Worker before rolling it out. The `auth-preview` Wrangler environment uses a local D1 database. Run `wrangler d1 migrations apply MCP_USAGE --env auth-preview --local`, then `wrangler dev --env auth-preview --port 8793` with the preview Auth issuer and key. For a live Auth provider, its registered consent URL must match the preview origin. The local D1 environment is for development only.
5. After verifying real email delivery and the OAuth flow in Codex and Claude Code, enable the authenticated Worker and set `authentication: "oauth"` in `mcp/config.json`. Build the site and publish using the existing release procedure. Existing users will be prompted to sign in on their next connection.

## Metrics

Structured Worker logs include initialization attempts, response status, tool outcomes, delivered asset IDs and misses. Daily reporting is backed by the same Supabase project. Set `TRACE_MCP_PRODUCT_METRICS=true` to send one background aggregate update per operation. Each update uses allowlisted client labels and outcomes. ChatGPT has its own route. Other authenticated clients are classified by their self-reported OAuth registration. Failed attempts that cannot be attributed appear as unknown. Asset delivery counts represent tool calls, not file downloads.

Routine search text stays out of metrics. The native search tool can explicitly report a missing public brand or emoji with `reportMissing: true`, after user permission. Missing variants record only a known catalog ID and an allowlisted variant name when available. Confirmed feedback is counted separately. Daily metrics expire after 90 days.

Quota reporting uses the existing charge ledger and records observed allowance changes for up to 365 days after a period ends. Paid starts can close an earlier free period. Test overrides are excluded from product statistics. Percentiles use completed periods with at least one charge. The share of exhausted periods measures whether the limit was observed at zero at any point in that period. Average time to exhaustion uses observed transitions. Pre-release limit and bonus history is unavailable.

Open the local admin page and select **MCP**. The report endpoint is `GET /functions/v1/trace-mcp/report?days=30`, protected by the same admin key as the other tabs. It serves aggregate quota, demand and client tables for 7, 30 or 90 days. Supabase service-role users can call `trace_mcp_quota_report`, `trace_mcp_demand_report` and `trace_mcp_client_report` directly with a UTC date range.

## Product checks and distribution

Run `npm test` from this directory after installing the site's development dependencies. The MCP client test uses the local catalog and mocks its network requests, including delivery and feedback. Run `npm run check` for the Worker and `deno check supabase/functions/trace-mcp/index.ts` from the repository root for the Edge Function.

The public Skill source is `skills/trace-logos/SKILL.md`. The Codex and Claude Code guides keep their existing OAuth flow and use the client-specific user Skill path when writable. Skill and guide updates ship through the site release. Cursor, Gemini CLI and other clients can use MCP server instructions when the client passes them to its agent. Verify persistence in the actual client before claiming cross-project support.

Use the [MCP page](https://trace-logos.ru/mcp/) as the landing URL and `https://mcp.tlgo.workers.dev/` as the Streamable HTTP endpoint when drafting listings. Describe Telegram OAuth, catalog search, asset delivery and the Free allowance. The public MCP Registry entry requires verified namespace ownership and a successful remote validation before submission.

The authenticated `submit_feedback` tool accepts structured requests with explicit consent. Supabase stores the request first and attempts one notification to the configured admin chat. A repeat within seven days returns the existing ID. A repeat after a documented send failure can retry the notice after one minute. An ambiguous Telegram result stays saved for operator review. Accepted submissions are limited to five per account per 24 hours.

The administrator-only `trace_mcp_daily_usage` view derives UTC counts from the existing accounts and charged-material ledger. It distinguishes newly created accounts, first material use and returning accounts. Worker logs cover OAuth starts/completions, initialization client family, tool outcome and duration. No raw search terms are included in routine search logs.

## ChatGPT

The same Worker exposes `https://mcp.tlgo.workers.dev/chatgpt` for the
ChatGPT view. It uses the Telegram OAuth issuer and existing Supabase bridge.
The OAuth access token is scoped to the requested MCP resource. The gallery
uses catalog previews and one-hour attachment URLs for the delivered formats.
These URLs grant access to one file and can be shared until expiration. They
are distinct from the OAuth token. No payment or upgrade flow is available
on the ChatGPT endpoint.

For developer testing, add that URL as a custom MCP server in ChatGPT with OAuth
and dynamic client registration. Register the redirect URI shown by the host.
The tenant must permit custom MCP and the tester signs in using Telegram.
Verify a real chat, the displayed balance, the gallery and both formats for
Telegram, a PNG-only emoji, and the approval flow for a catalog request.

`chatgpt-plugin/` is the OpenAI directory submission draft. ZIP its contents
from that directory so that `plugin.json`, `mcp.json`, and `assets/` are at the
archive root. Before submission, publish the policy/support anchors in the
site release, complete OpenAI developer identity and endpoint ownership
verification, and attach real reviewer-accessible demo and sign-in instructions.
The verified identity and any reviewer credentials belong in the OpenAI portal.
