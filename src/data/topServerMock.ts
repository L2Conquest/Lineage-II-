export interface RaidBossRankItem {
  id: number
  name: string
  level?: string | null
  status: 'alive' | 'dead'
  respawnWindow?: string
}

export interface BossJewelRankItem {
  itemType: number
  jewelName: string
  ownerName: string
  clanName: string
  location: string
  status: 'Owned' | 'Auction'
}

export interface PvpPkRankItem {
  position: number
  charName: string
  clanName: string
  classId?: number
  className: string
  value: number
}

export const raidBossMock: RaidBossRankItem[] = [
  { id: 25035, name: "Shilen's Messenger Cabrio", level: '70', status: 'alive' },
  { id: 25220, name: 'Death Lord Hallate', level: '73', status: 'alive' },
  { id: 25286, name: 'Anakim', level: '80', status: 'dead', respawnWindow: '05-09h' },
  { id: 25283, name: 'Lilith', level: '80', status: 'dead', respawnWindow: '00-04h' },
  { id: 25325, name: 'Flame of Splendor Barakiel', level: '80', status: 'dead', respawnWindow: '10+h' },
]

export const bossJewelMock: BossJewelRankItem[] = [
  { itemType: 6656, jewelName: 'Earring of Antharas', ownerName: 'AegisKnight', clanName: 'Aegis', location: 'Inventory', status: 'Owned' },
  { itemType: 6657, jewelName: 'Necklace of Valakas', ownerName: 'InfernoMage', clanName: 'Legacy', location: 'Inventory', status: 'Owned' },
  { itemType: 8191, jewelName: "Frintezza's Necklace", ownerName: 'RoyalSoul', clanName: 'Valhalla', location: 'Clan Warehouse', status: 'Owned' },
  { itemType: 6658, jewelName: 'Ring of Baium', ownerName: 'AegisLord', clanName: 'Aegis', location: 'Inventory', status: 'Owned' },
  { itemType: 6659, jewelName: "Zaken's Earring", ownerName: 'DarkNero', clanName: 'Revenants', location: 'Clan Warehouse', status: 'Owned' },
  { itemType: 6660, jewelName: 'Ring of Queen Ant', ownerName: 'Auction House', clanName: '-', location: 'Pawnshop', status: 'Auction' },
  { itemType: 6661, jewelName: 'Earring of Orfen', ownerName: 'Auction House', clanName: '-', location: 'Pawnshop', status: 'Auction' },
  { itemType: 6662, jewelName: 'Ring of Core', ownerName: 'Auction House', clanName: '-', location: 'Pawnshop', status: 'Auction' },
]

export const topPvpMock: PvpPkRankItem[] = [
  { position: 1, charName: 'AegisBlade', clanName: 'Aegis', classId: 88, className: 'Duelist', value: 982 },
  { position: 2, charName: 'StormLuna', clanName: 'Valhalla', classId: 103, className: 'MysticMuse', value: 911 },
  { position: 3, charName: 'HunterZero', clanName: 'Revenants', classId: 92, className: 'Sagittarius', value: 874 },
  { position: 4, charName: 'SilentEdge', clanName: 'Aegis', classId: 108, className: 'GhostHunter', value: 801 },
  { position: 5, charName: 'ArcFlare', clanName: 'Legacy', classId: 94, className: 'Archmage', value: 780 },
]

export const topPkMock: PvpPkRankItem[] = [
  { position: 1, charName: 'RedSkull', clanName: 'Chaos', classId: 113, className: 'Titan', value: 422 },
  { position: 2, charName: 'NoMercy', clanName: 'Chaos', classId: 89, className: 'Dreadnought', value: 396 },
  { position: 3, charName: 'VenomFang', clanName: 'Revenants', classId: 101, className: 'WindRider', value: 355 },
  { position: 4, charName: 'FrostHex', clanName: 'Valhalla', classId: 110, className: 'StormScreamer', value: 339 },
  { position: 5, charName: 'SteelMark', clanName: 'Legacy', classId: 93, className: 'Adventurer', value: 301 },
]
