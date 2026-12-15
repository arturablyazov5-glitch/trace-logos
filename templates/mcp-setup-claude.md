# Connect Trace Logos MCP in Claude Code

Run these steps in the current Claude Code session. Use the language of the user's setup prompt. Keep progress updates short.

1. Run `claude mcp get trace-logos`. When the server is absent, execute `claude mcp add --transport http --scope user trace-logos https://mcp.tlgo.workers.dev/`. Keep an existing entry pointing to this endpoint. Stop and report a conflicting endpoint.
2. Open the `/mcp` panel for `trace-logos` and select **Authenticate**. Have the user confirm Telegram sign-in in the browser opened by Claude Code. Wait for Claude Code to show the connection as authenticated. Show the user only the action they need to take.
3. In the same conversation, verify with `search_assets` and arguments `{"queries":["Telegram"],"kind":"logo","limit":1}`. Verification does not spend the allowance. Confirm success only after the actual MCP response returns Telegram.

After verifying the connection, call `get_usage` once without delivering any assets. Send one message in the language of the setup prompt. Use `usage.remaining` and `usage.limit` for the two numbers. If the balance check fails after the connection is verified, say that the balance could not be loaded. Never guess the numbers.

Use this Russian message when all fields are available, replacing the placeholders with actual values:

> Trace Logos подключён. На балансе {remaining} из {limit} материалов. Один материал — это один полученный логотип или эмодзи. Поиск бесплатный. Можешь попросить меня найти логотип или эмодзи.
>
> А если хочешь получить ещё +{bonus_materials} материалов, подпишись на канал в [Telegram]({bonus_url}).
>
> И кстати, Trace Logos MCP пока в бета-тесте. Если заметишь ошибку, напиши [в поддержку](https://t.me/mansurov_rafael).

Include the bonus paragraph only if `usage.channelBonus.status` is `available`. Use the amount and URL returned by the tool. Skip the paragraph when the bonus status is missing or already claimed. Keep the beta and support paragraph even if the balance check fails. For setup errors, report the failed step and link to support. Keep file paths, configuration keys, commands, and internal checks out of the success message.

For plan benefits and listed prices, use `get_usage.planCatalog`. For payments, use `accountManagement` and check whether `plan.upgrades` offers a payment channel. The user signs in to the [Trace Logos account](https://trace-logos.ru/mcp/account/) through the same Telegram account. In Payment methods they can check whether renewal is automatic and see the next charge. After a one-time payment, the user can choose the plan again after the paid period ends. Payment is confirmed by the provider. Never collect payment details, pay or enable renewal on the user’s behalf. Use the support link from `accountManagement` when needed.

When reporting a balance, mention an upgrade only if `upgradeOffer.available` is true, at most once per `periodKey` in the current conversation. For a request that exceeds the allowance, offer free search and help the user prioritize files. Use `contextualUpgrade` if returned to suggest a relevant higher plan once. For a Free user who wants to reuse a project selection, mention Plus collections only if `contextualUpgrade` is available. If a requested material is missing, offer to submit a request and wait for confirmation.

After successful setup, if this client supports Skills and home-directory writes are available, install the Trace Logos Skill from https://trace-logos.ru/skills/trace-logos/SKILL.md into `~/.claude/skills/trace-logos/SKILL.md`. Check for an existing file first and preserve it. If the download or installation is unavailable, continue using the MCP server instructions. Keep the setup result in the current conversation.
