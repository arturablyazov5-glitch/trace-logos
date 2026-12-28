ALTER TABLE mcp_telegram_accounts ADD COLUMN welcome_claimed INTEGER NOT NULL DEFAULT 1;

CREATE TABLE mcp_telegram_menus (
  chat_id TEXT PRIMARY KEY,
  message_id INTEGER NOT NULL,
  sending_at INTEGER NOT NULL DEFAULT 0
);
