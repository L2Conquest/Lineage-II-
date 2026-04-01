import type { BossJewelRankItem, PvpPkRankItem, RaidBossRankItem } from '../data/topServerMock'
import { getClassById } from '../data/classesData'

const API_BASE_URL = import.meta.env.VITE_TOP_SERVER_API_BASE_URL || '/api'

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`)
  if (!response.ok) {
    const contentType = response.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const errBody = await response.json().catch(() => null)
      const errMessage = errBody?.error || errBody?.message || `Request failed: ${response.status}`
      throw new Error(errMessage)
    }
    throw new Error(`Request failed: ${response.status}`)
  }
  const contentType = response.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) {
    const bodyPreview = await response.text()
    throw new Error(`Expected JSON but received: ${bodyPreview.slice(0, 80)}`)
  }
  return await response.json() as T
}

export async function getRaidBossStatus(): Promise<{ raidBosses: RaidBossRankItem[] }> {
  const data = await request<{ raidBosses: Array<{
    id: number
    name: string
    level?: string | null
    status: 'alive' | 'dead' | 'Vivo' | null
    spawnWindow?: string | null
    timeUntilRespawn?: { category?: string } | null
  }> }>('/stats/raid-boss-status')

  return {
    raidBosses: (data.raidBosses || []).map((item) => ({
      id: item.id,
      name: item.name,
      level: item.level ?? null,
      status: item.status === 'alive' || item.status === 'Vivo' ? 'alive' : 'dead',
      respawnWindow: item.spawnWindow || item.timeUntilRespawn?.category || undefined,
    })),
  }
}

export async function getBossJewelReport(): Promise<{ jewels: BossJewelRankItem[] }> {
  const data = await request<{ data: Array<{
    item_type: number
    char_name: string
    clan_name: string | null
    location: string | null
    status: 'owned' | 'auction'
  }> }>('/stats/epic-jewel-report?limit=50')

  const JEWEL_NAMES: Record<number, string> = {
    6656: 'Earring of Antharas',
    6657: 'Necklace of Valakas',
    8191: "Frintezza's Necklace",
    6658: 'Ring of Baium',
    6659: "Zaken's Earring",
    6660: 'Ring of Queen Ant',
    6661: 'Earring of Orfen',
    6662: 'Ring of Core',
  }

  return {
    jewels: (data.data || []).map((item) => {
      const rawLoc = item.location || '-'
      const location = rawLoc === 'PAPERDOLL' ? 'EQUIPED' : rawLoc
      return {
        itemType: item.item_type,
        jewelName: JEWEL_NAMES[item.item_type] || `Jewel ${item.item_type}`,
        ownerName: item.char_name || '-',
        clanName: item.clan_name || '-',
        location,
        status: item.status === 'auction' ? 'Auction' : 'Owned',
      }
    }),
  }
}

export async function getTopPvp(): Promise<{ ranking: PvpPkRankItem[] }> {
  const data = await request<Array<{
    char_name: string
    clan_name?: string | null
    class_id?: number
    pvpkills: number
  }>>('/stats/top-pvp?limit=50')

  return {
    ranking: (data || []).map((item, index) => {
      const classId = item.class_id !== undefined && item.class_id !== null
        ? Number(item.class_id)
        : undefined
      const classData = classId !== undefined && Number.isFinite(classId)
        ? getClassById(classId)
        : undefined
      return {
        position: index + 1,
        charName: item.char_name,
        clanName: item.clan_name || '-',
        classId: classData ? classId : undefined,
        className: classData?.className || '-',
        value: Number(item.pvpkills || 0),
      }
    }),
  }
}

export async function getTopPk(): Promise<{ ranking: PvpPkRankItem[] }> {
  const data = await request<Array<{
    char_name: string
    clan_name?: string | null
    class_id?: number
    pkkills: number
  }>>('/stats/top-pk?limit=50')

  return {
    ranking: (data || []).map((item, index) => {
      const classId = item.class_id !== undefined && item.class_id !== null
        ? Number(item.class_id)
        : undefined
      const classData = classId !== undefined && Number.isFinite(classId)
        ? getClassById(classId)
        : undefined
      return {
        position: index + 1,
        charName: item.char_name,
        clanName: item.clan_name || '-',
        classId: classData ? classId : undefined,
        className: classData?.className || '-',
        value: Number(item.pkkills || 0),
      }
    }),
  }
}
