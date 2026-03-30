const initializeConnection = require("../db/connection");
const { containsSQLiPattern } = require("../utils/validation");

async function ensurePawnshopTable(db) {
  const createTableSQL = `
    CREATE TABLE IF NOT EXISTS \`pawnshop\` (
      \`id\` INT NOT NULL AUTO_INCREMENT COMMENT 'ID único do item no pawnshop',
      \`ownerId\` INT NOT NULL COMMENT 'FK: personagem vendedor (characters.obj_Id)',
      \`itemType\` INT NOT NULL COMMENT 'Tipo do item',
      \`price\` BIGINT NOT NULL COMMENT 'Preço listado',
      \`currency\` VARCHAR(50) NOT NULL COMMENT 'Moeda usada (ex: ADENA, COIN)',
      \`amount\` BIGINT NOT NULL DEFAULT 1 COMMENT 'Quantidade do item',
      \`enchantLevel\` INT NOT NULL DEFAULT 0 COMMENT 'Nível de enchant',
      \`createdAt\` BIGINT NOT NULL COMMENT 'Timestamp UNIX de criação',
      PRIMARY KEY (\`id\`),
      KEY \`idx_ownerId\` (\`ownerId\`),
      KEY \`idx_itemType\` (\`itemType\`),
      KEY \`idx_createdAt\` (\`createdAt\`),
      KEY \`idx_currency\` (\`currency\`)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='Itens listados no pawnshop';
  `;
  await db.execute(createTableSQL);
}

const getEpicJewelReport = async (req, res) => {
  const allowedOrigins = [
    "https://projetol2eldoria.web.app",
    "https://projetol2eldoria.firebaseapp.com",
    "https://l2aegis.web.app",
    "https://l2aegis.firebaseapp.com",
    "http://localhost:5173",
    "http://localhost:3000",
  ];

  const origin = req.headers.origin;
  if (allowedOrigins.includes(origin)) {
    res.set("Access-Control-Allow-Origin", origin);
  }
  res.set("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    res.set("Access-Control-Allow-Methods", "GET");
    res.set("Access-Control-Allow-Headers", "Content-Type, Authorization");
    res.set("Access-Control-Max-Age", "3600");
    res.status(204).send("");
    return;
  }

  try {
    const db = initializeConnection();
    await ensurePawnshopTable(db);

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 15;
    const offset = (page - 1) * limit;
    const status = req.query.status;
    const itemType = req.query.item_type ? parseInt(req.query.item_type, 10) : null;
    const search = req.query.search ? req.query.search.trim() : null;
    if (search && containsSQLiPattern(search)) {
      return res.status(400).json({ error: "Parâmetro de busca inválido." });
    }

    const epicJewelIds = [6656, 6657, 8191, 6658, 6659, 6660, 6661, 6662];
    const itemTypeFilter = itemType ? [itemType] : epicJewelIds;
    const itemTypePlaceholder = itemTypeFilter.map(() => "?").join(",");

    let ownedWhereClause = `i.item_type IN (${itemTypePlaceholder}) AND i.boss_jewel_created_at IS NOT NULL`;
    let auctionWhereClause = `p.itemType IN (${itemTypePlaceholder})`;
    const ownedParams = [...itemTypeFilter];
    const auctionParams = [...itemTypeFilter];

    if (status === "owned") {
      const safeLimit = parseInt(limit, 10) || 15;
      const safeOffset = parseInt(offset, 10) || 0;

      const ownedQuery = `
        SELECT 
          i.item_id, 
          i.item_type,
          FROM_UNIXTIME(i.boss_jewel_created_at) as creation_time,
          i.location,
          CASE 
            WHEN i.location = 'CLANWH' THEN cs_clan.name
            ELSE c.char_name
          END as char_name,
          COALESCE(cs.name, cs_clan.name) as clan_name,
          'owned' as status,
          NULL as auction_price,
          NULL as auction_currency,
          NULL as auction_date,
          NULL as original_item_id,
          NULL as pawnshop_id
        FROM items i
        LEFT JOIN characters c ON i.owner_id = c.obj_Id
        LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
        LEFT JOIN clan_subpledges cs_clan ON i.owner_id = cs_clan.clan_id AND cs_clan.type = 0 AND i.location = 'CLANWH'
        WHERE ${ownedWhereClause}
        ${search ? `AND (CASE WHEN i.location = 'CLANWH' THEN cs_clan.name ELSE c.char_name END LIKE ? OR COALESCE(cs.name, cs_clan.name) LIKE ?)` : ""}
        ORDER BY i.boss_jewel_created_at DESC
        LIMIT ${safeLimit} OFFSET ${safeOffset};
      `;

      const ownedQueryParams = [...ownedParams];
      if (search) {
        const searchPattern = `%${search}%`;
        ownedQueryParams.push(searchPattern, searchPattern);
      }
      const [ownedRows] = await db.execute(ownedQuery, ownedQueryParams);

      const countQuery = `
        SELECT COUNT(*) as total
        FROM items i
        LEFT JOIN characters c ON i.owner_id = c.obj_Id
        LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
        LEFT JOIN clan_subpledges cs_clan ON i.owner_id = cs_clan.clan_id AND cs_clan.type = 0 AND i.location = 'CLANWH'
        WHERE ${ownedWhereClause}
        ${search ? `AND (CASE WHEN i.location = 'CLANWH' THEN cs_clan.name ELSE c.char_name END LIKE ? OR COALESCE(cs.name, cs_clan.name) LIKE ?)` : ""};
      `;
      const countParams = [...ownedParams];
      if (search) {
        const searchPattern = `%${search}%`;
        countParams.push(searchPattern, searchPattern);
      }
      const [countResult] = await db.execute(countQuery, countParams);
      const total = countResult[0].total;

      res.json({
        data: ownedRows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasMore: page * limit < total,
        },
      });
      return;
    }

    if (status === "auction") {
      try {
        const safeLimit = parseInt(limit, 10) || 15;
        const safeOffset = parseInt(offset, 10) || 0;
        const auctionQuery = `
          SELECT 
            p.id as item_id,
            p.itemType as item_type,
            NULL as creation_time,
            NULL as location,
            c.char_name,
            cs.name as clan_name,
            'auction' as status,
            p.price as auction_price,
            p.currency as auction_currency,
            FROM_UNIXTIME(p.createdAt) as auction_date,
            NULL as original_item_id,
            p.id as pawnshop_id
          FROM pawnshop p
          JOIN characters c ON p.ownerId = c.obj_Id
          LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
          WHERE ${auctionWhereClause}
          ${search ? `AND (c.char_name LIKE ? OR cs.name LIKE ?)` : ""}
          ORDER BY p.createdAt DESC
          LIMIT ${safeLimit} OFFSET ${safeOffset};
        `;

        const auctionQueryParams = [...auctionParams];
        if (search) {
          const searchPattern = `%${search}%`;
          auctionQueryParams.push(searchPattern, searchPattern);
        }
        const [auctionRows] = await db.execute(auctionQuery, auctionQueryParams);

        const countQuery = `
          SELECT COUNT(*) as total
          FROM pawnshop p
          JOIN characters c ON p.ownerId = c.obj_Id
          LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
          WHERE ${auctionWhereClause}
          ${search ? `AND (c.char_name LIKE ? OR cs.name LIKE ?)` : ""};
        `;
        const countParams = [...auctionParams];
        if (search) {
          const searchPattern = `%${search}%`;
          countParams.push(searchPattern, searchPattern);
        }
        const [countResult] = await db.execute(countQuery, countParams);
        const total = countResult[0].total;

        res.json({
          data: auctionRows,
          pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
            hasMore: page * limit < total,
          },
        });
        return;
      } catch (auctionError) {
        console.log("Tabela pawnshop não acessível:", auctionError.message);
        res.json({
          data: [],
          pagination: { page, limit, total: 0, totalPages: 0, hasMore: false },
        });
        return;
      }
    }

    const ownedQuery = `
      SELECT 
        i.item_id, 
        i.item_type,
        FROM_UNIXTIME(i.boss_jewel_created_at) as creation_time,
        i.location,
        CASE 
          WHEN i.location = 'CLANWH' THEN cs_clan.name
          ELSE c.char_name
        END as char_name,
        COALESCE(cs.name, cs_clan.name) as clan_name,
        'owned' as status,
        NULL as auction_price,
        NULL as auction_currency,
        NULL as auction_date,
        NULL as original_item_id,
        NULL as pawnshop_id,
        i.boss_jewel_created_at as sort_date
      FROM items i
      LEFT JOIN characters c ON i.owner_id = c.obj_Id
      LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
      LEFT JOIN clan_subpledges cs_clan ON i.owner_id = cs_clan.clan_id AND cs_clan.type = 0 AND i.location = 'CLANWH'
      WHERE ${ownedWhereClause}
      ${search ? `AND (CASE WHEN i.location = 'CLANWH' THEN cs_clan.name ELSE c.char_name END LIKE ? OR COALESCE(cs.name, cs_clan.name) LIKE ?)` : ""}
    `;

    let unionQuery = ownedQuery;
    const ownedQueryParams = [...ownedParams];
    if (search) {
      const searchPattern = `%${search}%`;
      ownedQueryParams.push(searchPattern, searchPattern);
    }

    try {
      const auctionQuery = `
        SELECT 
          p.id as item_id,
          p.itemType as item_type,
          NULL as creation_time,
          NULL as location,
          c.char_name,
          cs.name as clan_name,
          'auction' as status,
          p.price as auction_price,
          p.currency as auction_currency,
          FROM_UNIXTIME(p.createdAt) as auction_date,
          NULL as original_item_id,
          p.id as pawnshop_id,
          FROM_UNIXTIME(p.createdAt) as sort_date
        FROM pawnshop p
        JOIN characters c ON p.ownerId = c.obj_Id
        LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
        WHERE ${auctionWhereClause}
        ${search ? `AND (c.char_name LIKE ? OR cs.name LIKE ?)` : ""}
      `;

      unionQuery = `${ownedQuery} UNION ALL ${auctionQuery}`;
      const auctionQueryParams = [...auctionParams];
      if (search) {
        const searchPattern = `%${search}%`;
        auctionQueryParams.push(searchPattern, searchPattern);
      }

      const safeLimit = parseInt(limit, 10) || 15;
      const safeOffset = parseInt(offset, 10) || 0;
      const finalQuery = `
        SELECT 
          item_id, item_type, creation_time, location, char_name, clan_name, status,
          auction_price, auction_currency, auction_date, original_item_id, pawnshop_id
        FROM (${unionQuery}) AS combined
        ORDER BY sort_date DESC
        LIMIT ${safeLimit} OFFSET ${safeOffset};
      `;

      const allParams = [...ownedQueryParams, ...auctionQueryParams];
      const [allRows] = await db.execute(finalQuery, allParams);

      const countOwnedQuery = `
        SELECT COUNT(*) as total
        FROM items i
        LEFT JOIN characters c ON i.owner_id = c.obj_Id
        LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
        LEFT JOIN clan_subpledges cs_clan ON i.owner_id = cs_clan.clan_id AND cs_clan.type = 0 AND i.location = 'CLANWH'
        WHERE ${ownedWhereClause}
        ${search ? `AND (CASE WHEN i.location = 'CLANWH' THEN cs_clan.name ELSE c.char_name END LIKE ? OR COALESCE(cs.name, cs_clan.name) LIKE ?)` : ""};
      `;
      const countOwnedParams = [...ownedParams];
      if (search) {
        const searchPattern = `%${search}%`;
        countOwnedParams.push(searchPattern, searchPattern);
      }
      const [countOwnedResult] = await db.execute(countOwnedQuery, countOwnedParams);
      let total = countOwnedResult[0].total;

      try {
        const countAuctionQuery = `
          SELECT COUNT(*) as total
          FROM pawnshop p
          JOIN characters c ON p.ownerId = c.obj_Id
          LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
          WHERE ${auctionWhereClause}
          ${search ? `AND (c.char_name LIKE ? OR cs.name LIKE ?)` : ""};
        `;
        const countAuctionParams = [...auctionParams];
        if (search) {
          const searchPattern = `%${search}%`;
          countAuctionParams.push(searchPattern, searchPattern);
        }
        const [countAuctionResult] = await db.execute(countAuctionQuery, countAuctionParams);
        total += countAuctionResult[0].total;
      } catch (e) {
        // ignore
      }

      res.json({
        data: allRows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasMore: page * limit < total,
        },
      });
    } catch (auctionError) {
      const safeLimit2 = parseInt(limit, 10) || 15;
      const safeOffset2 = parseInt(offset, 10) || 0;
      const finalQuery = `
        SELECT 
          item_id, item_type, creation_time, location, char_name, clan_name, status,
          auction_price, auction_currency, auction_date, original_item_id, pawnshop_id
        FROM (${ownedQuery}) AS combined
        ORDER BY sort_date DESC
        LIMIT ${safeLimit2} OFFSET ${safeOffset2};
      `;
      const allParams = [...ownedQueryParams];
      const [ownedRows] = await db.execute(finalQuery, allParams);

      const countQuery = `
        SELECT COUNT(*) as total
        FROM items i
        LEFT JOIN characters c ON i.owner_id = c.obj_Id AND i.location != 'CLANWH'
        LEFT JOIN clan_subpledges cs ON c.clanid = cs.clan_id AND cs.type = 0
        LEFT JOIN clan_subpledges cs_clan ON i.owner_id = cs_clan.clan_id AND cs_clan.type = 0 AND i.location = 'CLANWH'
        WHERE ${ownedWhereClause}
        ${search ? `AND (COALESCE(c.char_name, cs_clan.name) LIKE ? OR COALESCE(cs.name, cs_clan.name) LIKE ?)` : ""};
      `;
      const countParams = [...ownedParams];
      if (search) {
        const searchPattern = `%${search}%`;
        countParams.push(searchPattern, searchPattern);
      }
      const [countResult] = await db.execute(countQuery, countParams);
      const total = countResult[0].total;

      res.json({
        data: ownedRows,
        pagination: {
          page,
          limit,
          total,
          totalPages: Math.ceil(total / limit),
          hasMore: page * limit < total,
        },
      });
    }
  } catch (error) {
    console.error("Get epic jewel report error:", {
      message: error.message,
      code: error.code,
      errno: error.errno,
      sqlState: error.sqlState,
      sqlMessage: error.sqlMessage,
      stack: error.stack?.split("\n").slice(0, 5).join("\n"),
      timestamp: new Date().toISOString(),
    });

    const transientCodes = [
      "ECONNREFUSED",
      "ETIMEDOUT",
      "ENOTFOUND",
      "PROTOCOL_CONNECTION_LOST",
      "ER_ACCESS_DENIED_ERROR",
      "ER_BAD_DB_ERROR",
      "ER_NO_SUCH_TABLE",
      "ER_BAD_FIELD_ERROR",
    ];
    if (transientCodes.includes(error.code)) {
      return res.status(503).json({
        error: "Serviço temporariamente indisponível. Tente novamente.",
      });
    }

    res.status(500).json({ error: "Erro ao gerar o relatório de joias." });
  }
};

module.exports = getEpicJewelReport;
