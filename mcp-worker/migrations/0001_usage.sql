CREATE TABLE mcp_deliveries (
  account_id TEXT NOT NULL,
  material TEXT NOT NULL,
  charged_at INTEGER NOT NULL,
  PRIMARY KEY (account_id, material, charged_at)
);

CREATE INDEX mcp_deliveries_period ON mcp_deliveries (account_id, charged_at);
