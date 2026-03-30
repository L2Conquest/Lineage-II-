const initializeConnection = require("../db/connection");
const { isTransientError, logError } = require("../utils/responseHelpers");

const RAID_BOSS_IDS = [
  25001, 25004, 25007, 25010, 25013, 25016, 25019, 25020, 25023, 25026, 25029,
  25032, 25035, 25038, 25041, 25044, 25047, 25050, 25051, 25054, 25057, 25060,
  25063, 25064, 25067, 25070, 25073, 25076, 25079, 25082, 25085, 25088, 25089,
  25092, 25095, 25098, 25099, 25102, 25103, 25106, 25109, 25112, 25115, 25119,
  25122, 25125, 25126, 25127, 25128, 25131, 25134, 25137, 25140, 25143, 25146,
  25149, 25152, 25155, 25158, 25159, 25162, 25163, 25166, 25169, 25170, 25173,
  25176, 25179, 25182, 25185, 25188, 25189, 25192, 25198, 25199, 25202, 25205,
  25208, 25211, 25214, 25217, 25220, 25223, 25226, 25229, 25230, 25233, 25234,
  25235, 25238, 25241, 25244, 25245, 25248, 25249, 25252, 25255, 25256, 25259,
  25260, 25263, 25266, 25269, 25272, 25273, 25276, 25277, 25280, 25281, 25282,
  25283, 25286, 25290, 25296, 25299, 25302, 25305, 25306, 25309, 25312, 25315,
  25316, 25319, 25322, 25325, 25328, 25352, 25354, 25357, 25360, 25362, 25365,
  25366, 25369, 25372, 25373, 25375, 25378, 25380, 25383, 25385, 25388, 25391,
  25392, 25394, 25395, 25398, 25401, 25404, 25407, 25410, 25412, 25415, 25418,
  25420, 25423, 25426, 25429, 25431, 25434, 25437, 25438, 25441, 25444, 25447,
  25450, 25453, 25456, 25460, 25463, 25467, 25470, 25473, 25475, 25478, 25481,
  25484, 25487, 25490, 25493, 25496, 25498, 25501, 25504, 25506, 25509, 25512,
  25514, 25523, 25524, 25527, 29056, 29060,
];

function getRaidBossDisplayTimezone() {
  return (
    process.env.RAID_BOSS_DISPLAY_TZ ||
    process.env.LOCAL_RAID_BOSS_DISPLAY_TZ ||
    "America/Sao_Paulo"
  );
}

/** Horário central de nascimento a partir de adjustedTimestamp (s), ±15 min, ex.: 21:45-22:15 */
function formatSpawnWindowPlusMinus15(adjustedTimestampSec) {
  if (!adjustedTimestampSec || adjustedTimestampSec <= 0) return null;
  const tz = getRaidBossDisplayTimezone();
  const centerMs = adjustedTimestampSec * 1000;
  const start = new Date(centerMs - 15 * 60 * 1000);
  const end = new Date(centerMs + 15 * 60 * 1000);
  const fmt = new Intl.DateTimeFormat("pt-BR", {
    timeZone: tz,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  return `${fmt.format(start)}-${fmt.format(end)}`;
}

const RAID_BOSS_NAMES = {
  25001: "Greyclaw Kutus", 25004: "Turek Mercenary Captain", 25007: "Retreat Spider Cletu",
  25010: "Furious Thieles", 25013: "Ghost of Peasant Leader", 25016: "The 3rd Underwater Guardian",
  25019: "Pan Dryad", 25020: "Breka Warlock Pastu", 25023: "Stakato Queen Zyrnna",
  25026: "Katu Van Leader Atui", 25029: "Atraiban", 25032: "Eva's Guardian Millenu",
  25035: "Shilen's Messenger Cabrio", 25038: "Tirak", 25041: "Remmel", 25044: "Barion",
  25047: "Karte", 25050: "Verfa", 25051: "Rahha", 25054: "Kernon", 25057: "Biconne of Blue Sky",
  25060: "Unrequited Kael", 25063: "Chertuba of Great Soul", 25064: "Wizard of Storm Teruk",
  25067: "Captain of Red Flag Shaka", 25070: "Enchanted Forest Watcher Ruell",
  25073: "Bloody Priest Rudelto", 25076: "Princess Molrang", 25079: "Cat's Eye Bandit",
  25082: "Leader of Cat Gang", 25085: "Timak Orc Chief Ranger", 25088: "Crazy Mechanic Golem",
  25089: "Soulless Wild Boar", 25092: "Korim", 25095: "Elf Renoa", 25098: "Sejarr's Servitor",
  25099: "Rotten Tree Repiro", 25102: "Shacram", 25103: "Sorcerer Isirr",
  25106: "Ghost of the Well Lidia", 25109: "Antharas Priest Cloe", 25112: "Agent of Beres Meana",
  25115: "Icarus Sample 1", 25119: "Messenger of Fairy Queen Berun", 25122: "Refugee Hopeful Leo",
  25125: "Fierce Tiger King Angel", 25126: "Longhorn Golkonda", 25127: "Langk Matriarch Rashkos",
  25128: "Vuku Grand Seer Gharmash", 25131: "Carnage Lord Gato", 25134: "Leto Chief Talkin",
  25137: "Beleth's Seer Sephia", 25140: "Hekaton Prime", 25143: "Fire of Wrath Shuriel",
  25146: "Serpent Demon Bifrons", 25149: "Zombie Lord Crowl", 25152: "Flame Lord Shadar",
  25155: "Shaman King Selu", 25158: "King Tarlk", 25159: "Paniel the Unicorn",
  25162: "Giant Marpanak", 25163: "Roaring Skylancer", 25166: "Ikuntai", 25169: "Ragraman",
  25170: "Lizardmen Leader Hellion", 25173: "Tiger King Karuta", 25176: "Black Lily",
  25179: "Guardian of the Statue of Giant Karum", 25182: "Demon Kurikups",
  25185: "Tasaba Patriarch Hellena", 25188: "Apepi", 25189: "Cronos's Servitor Mumu",
  25192: "Earth Protector Panathen", 25198: "Fafurion's Herald Lokness",
  25199: "Water Dragon Seer Sheshark", 25202: "Krokian Padisha Sobekk",
  25205: "Ocean Flame Ashakiel", 25208: "Water Couatle Ateka", 25211: "Sebek",
  25214: "Fafurion's Page Sika", 25217: "Cursed Clara", 25220: "Death Lord Hallate",
  25223: "Soul Collector Acheron", 25226: "Roaring Lord Kastor", 25229: "Storm Winged Naga",
  25230: "Timak Seer Ragoth", 25233: "Spirit of Andras the Betrayer", 25234: "Ancient Weird Drake",
  25235: "Vanor Chief Kandra", 25238: "Abyss Brukunt", 25241: "Harit Hero Tamash",
  25244: "Last Lesser Giant Olkuth", 25245: "Last Lesser Giant Glaki", 25248: "Doom Blade Tanatos",
  25249: "Palatanos of Horrific Power", 25252: "Palibati Queen Themis", 25255: "Gargoyle Lord Tiphon",
  25256: "Taik High Prefect Arak", 25259: "Zaken's Butcher Krantz", 25260: "Iron Giant Totem",
  25263: "Kernon's Faithful Servant Kelone", 25266: "Bloody Empress Decarbia",
  25269: "Beast Lord Behemoth", 25272: "Partisan Leader Talakin", 25273: "Carnamakos",
  25276: "Death Lord Ipos", 25277: "Lilith's Witch Marilion", 25280: "Pagan Watcher Cerberon",
  25281: "Anakim's Nemesis Zakaron", 25282: "Death Lord Shax", 25283: "Lilith", 25286: "Anakim",
  25290: "Daimon the White-Eyed", 25296: "Icicle Emperor Bumbalump", 25299: "Ketra's Hero Hekaton",
  25302: "Ketra's Commander Tayr", 25305: "Ketra's Chief Brakki", 25306: "Soul of Fire Nastron",
  25309: "Varka's Hero Shadith", 25312: "Varka's Commander Mos", 25315: "Varka's Chief Horus",
  25316: "Soul of Water Ashutar", 25319: "Ember", 25322: "Demon's Agent Falston",
  25325: "Flame of Splendor Barakiel", 25328: "Eilhalder von Hellmann",
  25352: "Giant Wasteland Basilisk", 25354: "Gargoyle Lord Sirocco", 25357: "Sukar Wererat Chief",
  25360: "Tiger Hornet", 25362: "Tracker Leader Sharuk", 25365: "Patriarch Kuroboros",
  25366: "Kuroboros' Priest", 25369: "Soul Scavenger", 25372: "Discarded Guardian",
  25373: "Malex Herald of Dagoniel", 25375: "Zombie Lord Farakelsus", 25378: "Madness Beast",
  25380: "Kaysha Herald of Icarus", 25383: "Revenant of Sir Calibus", 25385: "Evil Spirit Tempest",
  25388: "Red Eye Captain Trakia", 25391: "Nurka's Messenger", 25392: "Captain of Queen's Royal Guards",
  25394: "Premo Prime", 25395: "Archon Suscepter", 25398: "Eye of Beleth", 25401: "Skyla",
  25404: "Corsair Captain Kylon", 25407: "Lord Ishka", 25410: "Road Scavenger Leader",
  25412: "Necrosentinel Royal Guard", 25415: "Nakondas", 25418: "Dread Avenger Kraven",
  25420: "Orfen's Handmaiden", 25423: "Fairy Queen Timiniel", 25426: "Betrayer of Urutu Freki",
  25429: "Mammon Collector Talos", 25431: "Flamestone Golem", 25434: "Bandit Leader Barda",
  25437: "Timak Orc Gosmos", 25438: "Thief Kelbar", 25441: "Evil Spirit Cyrion",
  25444: "Enmity Ghost Ramdal", 25447: "Immortal Savior Mardil", 25450: "Cherub Galaxia",
  25453: "Meanas Anor", 25456: "Mirror of Oblivion", 25460: "Deadman Ereve",
  25463: "Harit Guardian Garangky", 25467: "Gorgolos", 25470: "Last Titan Utenus",
  25473: "Grave Robber Kim", 25475: "Ghost Knight Kabed", 25478: "Shilen's Priest Hisilrome",
  25481: "Magus Kenishee", 25484: "Zaken's Chief Mate Tillion", 25487: "Water Spirit Lian",
  25490: "Gwindorr", 25493: "Eva's Spirit Niniel", 25496: "Fafurion's Envoy Pingolpin",
  25498: "Fafurion's Henchman Istary", 25501: "Boss Akata", 25504: "Nellis' Vengeful Spirit",
  25506: "Rayito the Looter", 25509: "Dark Shaman Varangka", 25512: "Gigantic Chaos Golem",
  25514: "Queen Shyeed", 25523: "Plague Golem", 25524: "Flamestone Giant", 25527: "Uruka",
  29056: "Ice Fairy Sirra", 29060: "Captain of the Ice Queen's Royal Guard",
};

const getRaidBossStatus = async (req, res) => {
  try {
    const db = initializeConnection();
    const raidBossIds = RAID_BOSS_IDS;
    if (!raidBossIds || raidBossIds.length === 0) {
      return res.status(200).json({ raidBosses: [] });
    }

    const placeholders = raidBossIds.map(() => "?").join(",");
    const [raidBossRows] = await db.execute(
      `SELECT id, current_hp, current_mp, respawn_delay FROM raidboss_status WHERE id IN (${placeholders})`,
      raidBossIds
    );

    const raidBosses = raidBossRows.map((row) => {
      const bossId = row.id;
      const respawnDelay = row.respawn_delay;
      const currentHp = row.current_hp;
      const currentMp = row.current_mp;

      let timeUntilRespawn = null;
      let timeCategory = null;
      let isAlive = false;
      const now = Math.floor(Date.now() / 1000);

      if (respawnDelay && respawnDelay > 0) {
        const adjustedTimestamp = respawnDelay - 10800;
        const timeRemainingSeconds = adjustedTimestamp - now;
        const timeRemainingHours = timeRemainingSeconds / 3600;

        if (timeRemainingSeconds <= 0) {
          isAlive = true;
          timeCategory = null;
        } else {
          isAlive = false;
          if (timeRemainingHours > 10) timeCategory = "10+";
          else if (timeRemainingHours >= 5) timeCategory = "05-09";
          else timeCategory = "00-04";

          timeUntilRespawn = {
            timestamp: adjustedTimestamp,
            hoursRemaining: timeRemainingHours,
            category: timeCategory,
          };
        }
      } else {
        isAlive = currentHp !== null && currentHp > 0;
      }

      const spawnWindow =
        !isAlive && timeUntilRespawn?.timestamp
          ? formatSpawnWindowPlusMinus15(timeUntilRespawn.timestamp)
          : null;

      return {
        id: bossId,
        name: RAID_BOSS_NAMES[bossId] || `Boss ${bossId}`,
        timeUntilRespawn,
        spawnWindow,
        currentHp,
        currentMp,
        isAlive,
        status: isAlive ? "alive" : "dead",
      };
    });

    // Mortos com respawn mais próximo no topo (timestamp menor primeiro); vivos por último
    raidBosses.sort((a, b) => {
      if (!a.isAlive && b.isAlive) return -1;
      if (a.isAlive && !b.isAlive) return 1;
      if (!a.isAlive && !b.isAlive) {
        const tA = a.timeUntilRespawn?.timestamp ?? Number.MAX_SAFE_INTEGER;
        const tB = b.timeUntilRespawn?.timestamp ?? Number.MAX_SAFE_INTEGER;
        return tA - tB;
      }
      return String(a.name).localeCompare(String(b.name));
    });

    return res.status(200).json({ success: true, raidBosses });
  } catch (error) {
    logError("Get raid boss status", error);
    if (isTransientError(error)) {
      return res.status(503).json({
        success: false,
        error: "Serviço temporariamente indisponível. Tente novamente.",
      });
    }
    return res.status(500).json({
      success: false,
      error: "Erro interno do servidor ao buscar status dos raid bosses.",
    });
  }
};

module.exports = getRaidBossStatus;
