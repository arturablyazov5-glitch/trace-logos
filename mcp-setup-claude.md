# Connect Trace Logos MCP in Claude Code

Run these steps in the current Claude Code session. Use the language of the user's setup prompt. Keep progress updates short.

1. Run `claude mcp get trace-logos`. When the server is absent, execute `claude mcp add --transport http --scope user trace-logos https://mcp.tlgo.workers.dev/`. Keep an existing entry pointing to this endpoint. Stop and report a conflicting endpoint.
2. Open the `/mcp` panel for `trace-logos` and select **Authenticate**. Have the user confirm Telegram sign-in in the browser opened by Claude Code. Wait for Claude Code to show the connection as authenticated. Show the user only the action they need to take.
3. In the same conversation, verify with `search_assets` and arguments `{"queries":["Telegram"],"kind":"logo","limit":1}`. Verification does not spend the allowance. Confirm success only after the actual MCP response returns Telegram.

After reporting the setup result, say in the user's language that Trace Logos MCP is in beta and ask them to report any errors to [Telegram support](https://t.me/mansurov_rafael). In Russian: «Trace Logos MCP пока в бета-тесте. Если заметите ошибку, напишите [в поддержку в Telegram](https://t.me/mansurov_rafael).»

After confirming a new connection, read `get_usage` once if it is available. If `usage.channelBonus.status` is `available`, offer the bonus amount and link from that response in one short sentence in the user's language. Skip the offer if the field is missing or the bonus was already claimed. Do not delay the user's first asset request for this check.

When answering a balance question, mention Plus and Pro only if `get_usage` returns `upgradeOffer`. Mention the offer at most once per `periodKey` in the current conversation. If `available` is false, say the plans are coming soon and provide no purchase link.
