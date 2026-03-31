async function ensureAccountsTable(db) {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS \`accounts\` (
      \`login\` VARCHAR(45) NOT NULL,
      \`password\` VARCHAR(255) NOT NULL,
      \`l2email\` VARCHAR(255) NOT NULL,
      \`created_at\` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      \`reset_token\` VARCHAR(128) NULL DEFAULT NULL,
      \`reset_token_expires\` TIMESTAMP NULL DEFAULT NULL,
      \`reset_requested_at\` TIMESTAMP NULL DEFAULT NULL,
      \`reset_requested_ip\` VARCHAR(45) NULL DEFAULT NULL,
      PRIMARY KEY (\`login\`),
      KEY \`idx_l2email\` (\`l2email\`),
      KEY \`idx_reset_token\` (\`reset_token\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  `);

  const columnsToEnsure = [
    ["l2email", "ALTER TABLE `accounts` ADD COLUMN `l2email` VARCHAR(255) NOT NULL DEFAULT '' AFTER `password`"],
    ["created_at", "ALTER TABLE `accounts` ADD COLUMN `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP"],
    ["reset_token", "ALTER TABLE `accounts` ADD COLUMN `reset_token` VARCHAR(128) NULL DEFAULT NULL"],
    ["reset_token_expires", "ALTER TABLE `accounts` ADD COLUMN `reset_token_expires` TIMESTAMP NULL DEFAULT NULL"],
    ["reset_requested_at", "ALTER TABLE `accounts` ADD COLUMN `reset_requested_at` TIMESTAMP NULL DEFAULT NULL"],
    ["reset_requested_ip", "ALTER TABLE `accounts` ADD COLUMN `reset_requested_ip` VARCHAR(45) NULL DEFAULT NULL"],
  ];

  for (const [columnName, alterStatement] of columnsToEnsure) {
    const [rows] = await db.execute(
      `SELECT COUNT(*) AS total
       FROM information_schema.COLUMNS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'accounts'
         AND COLUMN_NAME = ?`,
      [columnName]
    );
    if (Number(rows?.[0]?.total || 0) === 0) {
      await db.execute(alterStatement);
    }
  }

  const indexesToEnsure = [
    ["idx_l2email", "CREATE INDEX idx_l2email ON accounts(l2email)"],
    ["idx_reset_token", "CREATE INDEX idx_reset_token ON accounts(reset_token)"],
  ];

  for (const [indexName, createStatement] of indexesToEnsure) {
    const [rows] = await db.execute(
      `SELECT COUNT(*) AS total
       FROM information_schema.STATISTICS
       WHERE TABLE_SCHEMA = DATABASE()
         AND TABLE_NAME = 'accounts'
         AND INDEX_NAME = ?`,
      [indexName]
    );
    if (Number(rows?.[0]?.total || 0) === 0) {
      await db.execute(createStatement);
    }
  }
}

module.exports = {
  ensureAccountsTable,
};
