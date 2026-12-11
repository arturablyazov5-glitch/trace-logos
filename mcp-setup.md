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
4. Verify in the background with the command below. Return its result in the current conversation. Use the same execution method for later Trace Logos requests in this conversation. Never ask the user to start a new chat for verification.

```sh
codex -c 'mcp_servers.trace-logos.required=true' -c 'mcp_servers.trace-logos.startup_timeout_sec=20' exec --ephemeral --skip-git-repo-check --sandbox read-only --json 'Call only the trace-logos MCP tool search_assets with {"queries":["Telegram"],"kind":"logo","limit":1}. Do not deliver a file.'
```

Check the completed MCP tool call in the JSON output before claiming success. When fulfilling a later asset request, use the requested name and pass `deliver: true` to return the SVG or PNG URL. The verification search itself does not spend a material. Report the exact failed step if a command fails. Preserve unrelated settings.

Keep user-facing updates short. Show only the action the user needs to take, the result they asked for, or an actionable error. On successful setup in Russian, say: «Trace Logos подключён. Можно пользоваться в этом чате.» Keep file paths, configuration keys, commands, OAuth terminology, and internal checks out of the success message unless the user asks for technical details.

After reporting the setup result, say in the user's language that Trace Logos MCP is in beta and ask them to report any errors to [Telegram support](https://t.me/mansurov_rafael). In Russian: «Trace Logos MCP пока в бета-тесте. Если заметите ошибку, напишите [в поддержку в Telegram](https://t.me/mansurov_rafael).»

After confirming a new connection, read `get_usage` once if it is available. If `usage.channelBonus.status` is `available`, add one short sentence in the user's language with the offered amount and link. In Russian: «Хотите +100 материалов? [Получить бонус в Telegram]({url}).» Use the URL from the tool response. Skip the offer if the field is missing or already claimed. Do not delay the user's first asset request for this check.

The user can authorize messages from @brand_icon_bot during sign-in. The bot sends one welcome message. Continue MCP verification regardless of Telegram message delivery.

The Free plan includes 500 materials per month, with the reset date based on the first connection. One allowance covers logos and emoji across all connected clients. Use `get_usage` for the exact reset time. Paid allowances will renew on successful payments for the next billing period. Paid plans are not on sale yet.

When answering a balance question or reporting the remaining allowance, mention Plus and Pro only if `get_usage` returns `upgradeOffer`. Mention it at most once per `periodKey` in the current conversation, after answering the user's request. If `available` is false, say the plans are coming soon and provide no purchase link. For example: «Период Free скоро закончится. Если нужен больший лимит, скоро можно будет перейти на Plus или Pro.»
