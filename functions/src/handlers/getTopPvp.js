const initializeConnection = require("../db/connection");
const {
  setupResponseHeaders,
  sendSuccess,
  sendError,
  isTransientError,
  logError,
} = require("../utils/responseHelpers");
const { validatePositiveInteger } = require("../utils/validation");

exports.getTopPvp = async (req, res) => {
  if (!setupResponseHeaders(req, res)) return;

  try {
    const db = initializeConnection();
    const limitValidation = validatePositiveInteger(req.query.limit || 10, "limit", 100);
    const safeLimit = limitValidation.valid ? limitValidation.value : 10;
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
    const [rows] = await db.execute(`
      SELECT 
        c.char_name, 
        cs.name as clan_name,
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
        ) as class_id,
        COALESCE(c.pvpkills, 0) as pvpkills
      FROM characters c
      LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
      WHERE c.char_name IS NOT NULL
        AND c.char_name != ''
        AND c.char_name != 'null'
        AND c.obj_Id NOT IN (268475668, 268493913, 268494914, 268631171, 268879901)
      ORDER BY pvpkills DESC
      LIMIT ?
    `, [safeLimit]);

    sendSuccess(res, rows);
  } catch (error) {
    logError("Get top PvP", error);
    if (isTransientError(error)) {
      return sendError(
        res,
        "Serviço temporariamente indisponível. Tente novamente.",
        503
      );
    }
    sendError(res, "Internal server error");
  }
};
