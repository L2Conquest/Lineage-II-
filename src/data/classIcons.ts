import { classesData } from './classesData'

const AVAILABLE_CLASS_ICONS = new Set([
  'abyss_walker', 'adventurer', 'arcana_lord', 'archmage', 'artisan', 'assasin',
  'bishop', 'bladedancer', 'bounty_hunter', 'cardinal', 'cleric', 'dark_avenger',
  'dark_fighter', 'dark_mage', 'dark_wizard', 'destroyer', 'dominator', 'doomcryer',
  'dreadnought', 'duelist', 'dwarven_fighter', 'elder', 'elemental_master',
  'elemental_summoner', 'elven_fighter', 'elven_knight', 'elven_mage', 'elven_scout',
  'elven_wizard', 'evas_saint', 'evas_templar', 'fighter', 'fortune_seeker',
  'ghost_hunter', 'ghost_sentinel', 'gladiator', 'grand_khavatari', 'hawkeye',
  'hell_knight', 'hierophant', 'knight', 'maestro', 'mage', 'moonlight_sentinel',
  'mystic_muse', 'necromancer', 'oracle', 'orc_fighter', 'orc_mage', 'orc_monk',
  'orc_raider', 'orc_shaman', 'overlord', 'paladin', 'palus_knight',
  'phantom_ranger', 'phantom_summoner', 'phoenix_knight', 'plain_walker',
  'prophet', 'rogue', 'sagittarius', 'scavenger', 'shillien_elder',
  'shillien_knight', 'shillien_oracle', 'shillien_saint', 'shillien_templar',
  'silver_ranger', 'sorcerer', 'soultaker', 'spectral_dancer', 'spectral_master',
  'spellhowler', 'spellsinger', 'storm_screamer', 'sword_muse', 'swordsinger',
  'temple_knight', 'titan', 'treasure_hunter', 'tyrant', 'warcryer', 'warlock',
  'warlord', 'warrior', 'warsmith', 'wind_rider', 'wizard',
])

const RACE_ICON_PREFIX: Record<string, string> = {
  H: 'human',
  E: 'elven',
  DE: 'dark',
  O: 'orc',
  D: 'dwarven',
}

const BASE_ICON_ALIASES: Record<string, string> = {
  sorceror: 'sorcerer',
  paulus_knight: 'palus_knight',
  plains_walker: 'plain_walker',
  assassin: 'assasin',
  blade_dancer: 'bladedancer',
  sword_singer: 'swordsinger',
  spell_singer: 'spellsinger',
  eva_templar: 'evas_templar',
  eva_saint: 'evas_saint',
  grand_khauatari: 'grand_khavatari',
}

function toSnakeCase(value: string): string {
  return value
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .replace(/\s+/g, '_')
    .toLowerCase()
}

function normalizeIconBase(className: string): string {
  const snake = toSnakeCase(className)
  return BASE_ICON_ALIASES[snake] || snake
}

export function getClassIconPath(classId?: number, className?: string): string | null {
  const normalizedInput = className ? className.replace(/\s+/g, '').toLowerCase() : ''
  const byId = classId !== undefined ? classesData.find((item) => item.classID === classId) : undefined
  const byName = !byId && className
    ? classesData.find((item) => item.className.replace(/\s+/g, '').toLowerCase() === normalizedInput)
    : undefined

  const mapped = byId || byName
  if (!mapped) return null

  const base = normalizeIconBase(mapped.className)
  const racePrefix = RACE_ICON_PREFIX[mapped.race]

  const candidates = [
    racePrefix ? `${racePrefix}_${base}` : null,
    base,
  ].filter((item): item is string => Boolean(item))

  const matched = candidates.find((candidate) => AVAILABLE_CLASS_ICONS.has(candidate))
  return matched ? `/classicons/${matched}.png` : null
}
