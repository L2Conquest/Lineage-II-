async function ensureTopServerTables(db) {
  await db.execute(`
    CREATE TABLE IF NOT EXISTS raidboss_status (
      id INT NOT NULL PRIMARY KEY,
      current_hp BIGINT DEFAULT 0,
      respawn_delay BIGINT DEFAULT 0
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS items (
      item_id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      item_type INT NOT NULL,
      owner_id BIGINT NOT NULL DEFAULT 0,
      location VARCHAR(32) DEFAULT 'INVENTORY',
      KEY idx_item_type (item_type)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS characters (
      obj_Id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
      char_name VARCHAR(64) NOT NULL,
      pvpkills INT DEFAULT 0,
      pkkills INT DEFAULT 0,
      KEY idx_char_name (char_name)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);
}

module.exports = {
  ensureTopServerTables,
};
