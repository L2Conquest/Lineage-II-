const initializeConnection = require("../db/connection");

module.exports = async function getCharacters(req, res) {
  const accountLogin = req.user?.login;
  if (!accountLogin) {
    return res.status(401).json({ error: "Sessão inválida." });
  }

  try {
    const db = initializeConnection();
    const [columnRows] = await db.execute(
      `
      SELECT COLUMN_NAME
      FROM information_schema.COLUMNS
      WHERE TABLE_SCHEMA = DATABASE()
        AND TABLE_NAME = 'character_subclasses'
        AND COLUMN_NAME IN ('class_id', 'classid')
      `
    );
    const subclassClassColumn = columnRows.some((row) => row.COLUMN_NAME === "class_id")
      ? "class_id"
      : "classid";

    const [characters] = await db.execute(
      `
      SELECT
        c.obj_Id AS id,
        c.char_name AS name,
        COALESCE(
          (
            SELECT css.${subclassClassColumn}
            FROM character_subclasses css
            WHERE css.char_obj_id = c.obj_Id AND css.active = 1
            LIMIT 1
          ),
          (
            SELECT css.${subclassClassColumn}
            FROM character_subclasses css
            WHERE css.char_obj_id = c.obj_Id AND css.isBase = 1
            LIMIT 1
          ),
          c.base_class_id
        ) AS classID,
        COALESCE(
          (
            SELECT css.level
            FROM character_subclasses css
            WHERE css.char_obj_id = c.obj_Id AND css.active = 1
            LIMIT 1
          ),
          (
            SELECT css.level
            FROM character_subclasses css
            WHERE css.char_obj_id = c.obj_Id AND css.isBase = 1
            LIMIT 1
          ),
          1
        ) AS level
      FROM characters c
      WHERE c.account_name = ?
        AND c.deletetime = 0
      ORDER BY c.createtime DESC
      `,
      [accountLogin]
    );

    return res.status(200).json({
      login: accountLogin,
      characters,
    });
  } catch (error) {
    return res.status(500).json({ error: "Erro ao buscar personagens." });
  }
};
