---
name: trace-logos
transport: streamable-http
endpoint: https://mcp.tlgo.workers.dev
authentication: oauth
status: available
---

# Connect Trace Logos MCP in Codex

Execute these steps in the current conversation. Use the language of the user's setup prompt for all updates and the final reply. A Russian setup prompt means reply in Russian. Keep the current conversation open and report the result there.

1. Run `codex mcp list`. Add a missing `trace-logos` entry using `codex mcp add trace-logos --url https://mcp.tlgo.workers.dev`. Keep an existing entry with the same URL. Stop and report a conflicting URL.
2. Use the normal browser-based Codex OAuth flow. The add command starts it automatically when it detects OAuth. If the server is already registered and needs sign-in, run `codex mcp login trace-logos`. While the command waits, say only that the login page is open and that the user should click **Войти через Telegram** and confirm access. Leave the login process running. Use the tab opened by Codex and never paste its OAuth URL into the chat or open it a second time. Wait for CLI confirmation.
3. When login succeeds, bring the originating app or terminal window back to the foreground using the available desktop controls. Keep the existing chat selected. The OAuth redirect itself belongs to the client and may show a completion page in the browser.
4. Verify in the current conversation. If the tools from the registered `trace-logos` MCP are available, call `search_assets` for Telegram and `get_usage` directly. If this session cannot see the tools yet, run the verification command below once in the background. The process waits for the registered server and disables app connectors for this check, so a separate ChatGPT app account cannot be mistaken for this connection. Return the result in the current conversation.

```sh
codex exec --disable apps --disable plugins -c 'mcp_servers.trace-logos.required=true' -c 'mcp_servers.trace-logos.startup_timeout_sec=25' --ephemeral --skip-git-repo-check --sandbox read-only --json 'Call only the registered trace-logos MCP tools search_assets with {"queries":["Telegram"],"kind":"logo","limit":1} and get_usage with {}. Return both results. Do not deliver a file.'
```

Check that the completed tool call comes from `trace-logos` before claiming success. The verification search does not spend a material. For subsequent requests, prefer the direct MCP tools when available. Search first, inspect variants when needed, and call `get_assets_batch` for the chosen materials only when the user requests files. If tools are still unavailable in the current chat, use a single short-lived Codex process for the requested operation. Do not rerun setup or ask for a new chat just to verify the connection. Preserve unrelated settings.

Use the `get_usage` result from the verification command without repeating the call. Send one message in the language of the setup prompt. Use `usage.remaining` and `usage.limit` for the two numbers. If the balance check fails after the connection is verified, say that the balance could not be loaded. Never guess the numbers.

Use this Russian message when all fields are available, replacing the placeholders with actual values:

> Trace Logos подключён. На балансе {remaining} из {limit} материалов. Один материал — это один полученный логотип или эмодзи. Поиск бесплатный. Можешь попросить меня найти логотип или эмодзи.
>
> А если хочешь получить ещё +{bonus_materials} материалов, подпишись на канал в [Telegram]({bonus_url}).
>
> И кстати, Trace Logos MCP пока в бета-тесте. Если заметишь ошибку, напиши [в поддержку](https://t.me/mansurov_rafael).

Include the bonus paragraph only if `usage.channelBonus.status` is `available`. Use the amount and URL returned by the tool. Skip the paragraph when the bonus status is missing or already claimed. Keep the beta and support paragraph even if the balance check fails. For setup errors, report the failed step and link to support. Keep file paths, configuration keys, commands, and internal checks out of the success message.

The user can authorize messages from @brand_icon_bot during sign-in. The bot sends one welcome message. Continue MCP verification regardless of Telegram message delivery.

The Free plan has a monthly allowance. One allowance covers logos and emoji across all connected clients. Use `get_usage` for the exact reset time.

For plan benefits and listed prices, use `get_usage.planCatalog`. For payments, use `accountManagement` and check whether `plan.upgrades` offers a payment channel. The user signs in to the [Trace Logos account](https://trace-logos.ru/mcp/account/) through the same Telegram account. In Payment methods they can check whether renewal is automatic and see the next charge. After a one-time payment, the user can choose the plan again after the paid period ends. Payment is confirmed by the provider. Never collect payment details, pay or enable renewal on the user’s behalf. Use the support link from `accountManagement` when needed.

When reporting a balance, mention an upgrade only if `upgradeOffer.available` is true, at most once per `periodKey` in the current conversation. For a request that exceeds the allowance, offer free search and help the user prioritize files. Use `contextualUpgrade` if returned to suggest a relevant higher plan once. For a Free user who wants to reuse a project selection, mention Plus collections only if `contextualUpgrade` is available. If a requested material is missing, offer to submit a request and wait for confirmation.

After successful setup, if this client supports Skills and home-directory writes are available, install the Trace Logos Skill from https://trace-logos.ru/skills/trace-logos/SKILL.md into `~/.agents/skills/trace-logos/SKILL.md`. Check for an existing file first and preserve it. If the download or installation is unavailable, continue using the MCP server instructions. Keep the setup result in the current conversation.
