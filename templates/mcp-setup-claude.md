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

Plus includes 1,000 materials for 99 RUB per month. Pro includes 5,000 for 299 RUB. For payment or plan questions, check `get_usage` and use the enabled channels in `plan.upgrades`. Sign in with the same Telegram account at https://trace-logos.ru/mcp/account/ for YooKassa. The same account page is accessible through /plans in @brand_icon_bot. Show only available channels. Payment is confirmed by the provider. Never collect payment details, pay or enable renewal on the user's behalf. To manage automatic renewal, upgrade or request a refund, use the original purchase channel. A website refund is based on unused materials in the current paid period. Use /paysupport for assistance.

When reporting a balance, mention an upgrade only if `upgradeOffer.available` is true, at most once per `periodKey` in the current conversation.

After successful setup, if this client supports Skills and home-directory writes are available, install the Trace Logos Skill from https://trace-logos.ru/skills/trace-logos/SKILL.md into `~/.claude/skills/trace-logos/SKILL.md`. Check for an existing file first and preserve it. If the download or installation is unavailable, continue using the MCP server instructions. Keep the setup result in the current conversation.
