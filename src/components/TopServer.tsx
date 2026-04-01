import { useEffect, useState, type UIEvent } from 'react'
import {
  getBossJewelReport,
  getRaidBossStatus,
  getTopPk,
  getTopPvp,
} from '../services/topServerService'
import type {
  BossJewelRankItem,
  PvpPkRankItem,
  RaidBossRankItem,
} from '../data/topServerMock'
import { getClassIconPath } from '../data/classIcons'
import { getClassById } from '../data/classesData'

const EPIC_JEWEL_ICONS: Record<number, string> = {
  6656: '/icon/accessory_earring_of_antaras_i00.png',
  6657: '/icon/accessory_necklace_of_valakas_i00.png',
  8191: '/icon/accessory_necklace_of_frintessa_i00.png',
  6658: '/icon/accessory_ring_of_baium_i00.png',
  6659: '/icon/accessory_earring_of_zaken_i00.png',
  6660: '/icon/accessory_ring_of_queen_ant_i00.png',
  6661: '/icon/accessory_earring_of_orfen_i00.png',
  6662: '/icon/accessory_ring_of_core_i00.png',
}

const RACE_LABEL_BY_CODE: Record<string, string> = {
  H: 'Human',
  DE: 'Dark Elf',
  E: 'Elven',
  D: 'Dwarf',
  O: 'Orc',
}

function TopServer() {
  const RAID_PAGE_SIZE = 10
  const JEWEL_PAGE_SIZE = 8
  const PVP_PAGE_SIZE = 10
  const PK_PAGE_SIZE = 10

  const [raidBosses, setRaidBosses] = useState<RaidBossRankItem[]>([])
  const [jewelReport, setJewelReport] = useState<BossJewelRankItem[]>([])
  const [topPvp, setTopPvp] = useState<PvpPkRankItem[]>([])
  const [topPk, setTopPk] = useState<PvpPkRankItem[]>([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'raid' | 'jewels' | 'pvp' | 'pk'>('raid')
  const [raidVisibleCount, setRaidVisibleCount] = useState(RAID_PAGE_SIZE)
  const [jewelVisibleCount, setJewelVisibleCount] = useState(JEWEL_PAGE_SIZE)
  const [pvpVisibleCount, setPvpVisibleCount] = useState(PVP_PAGE_SIZE)
  const [pkVisibleCount, setPkVisibleCount] = useState(PK_PAGE_SIZE)

  const visibleRaidBosses = raidBosses.slice(0, raidVisibleCount)
  const visibleJewelReport = jewelReport.slice(0, jewelVisibleCount)
  const visibleTopPvp = topPvp.slice(0, pvpVisibleCount)
  const visibleTopPk = topPk.slice(0, pkVisibleCount)

  useEffect(() => {
    let mounted = true

    async function loadData() {
      try {
        setLoading(true)
        setLoadError(null)
        const [raid, jewels, pvp, pk] = await Promise.allSettled([
          getRaidBossStatus(),
          getBossJewelReport(),
          getTopPvp(),
          getTopPk(),
        ])

        if (!mounted) return
        setRaidBosses(raid.status === 'fulfilled' ? (raid.value.raidBosses ?? []) : [])
        setJewelReport(jewels.status === 'fulfilled' ? (jewels.value.jewels ?? []) : [])
        setTopPvp(pvp.status === 'fulfilled' ? (pvp.value.ranking ?? []) : [])
        setTopPk(pk.status === 'fulfilled' ? (pk.value.ranking ?? []) : [])

        const failures = [raid, jewels, pvp, pk].filter(
          (result): result is PromiseRejectedResult => result.status === 'rejected'
        )
        if (failures.length > 0) {
          const reason = failures[0].reason instanceof Error ? failures[0].reason.message : 'Falha ao consultar API'
          setLoadError(`Não foi possível carregar os rankings em tempo real: ${reason}`)
          console.error('Top Server API failures:', failures.map((f) => f.reason))
        }
      } catch (error) {
        console.error('Erro ao carregar Top Server:', error)
        setLoadError('Não foi possível carregar os rankings em tempo real.')
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadData()
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    setRaidVisibleCount(RAID_PAGE_SIZE)
  }, [raidBosses.length])

  useEffect(() => {
    setJewelVisibleCount(JEWEL_PAGE_SIZE)
  }, [jewelReport.length])

  useEffect(() => {
    setPvpVisibleCount(PVP_PAGE_SIZE)
  }, [topPvp.length])

  useEffect(() => {
    setPkVisibleCount(PK_PAGE_SIZE)
  }, [topPk.length])

  function loadMoreOnScroll(
    event: UIEvent<HTMLDivElement>,
    total: number,
    currentVisible: number,
    setVisible: (updater: (prev: number) => number) => void,
    pageSize: number
  ) {
    const element = event.currentTarget
    const reachedBottom = element.scrollTop + element.clientHeight >= element.scrollHeight - 24

    if (reachedBottom && currentVisible < total) {
      setVisible((previous) => Math.min(previous + pageSize, total))
    }
  }

  function getClassRaceTooltip(player: PvpPkRankItem): string {
    if (player.classId === undefined) return `Class: ${player.className}`
    const classData = getClassById(player.classId)
    const race = classData?.race ? (RACE_LABEL_BY_CODE[classData.race] || classData.race) : 'Unknown'
    return `Class: ${player.className} | Race: ${race}`
  }

  return (
    <section id="top-server" className="relative min-h-screen min-h-[100dvh] bg-[#1A1A1A] text-white py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">Top Server</h2>
          <p className="text-center text-white/70 mb-10">
            Rankings em tempo real do servidor Aegis.
          </p>
          {loadError && (
            <div className="mb-6 rounded-md border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {loadError}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-6 justify-center">
            <button
              type="button"
              onClick={() => setActiveTab('raid')}
              className={`px-4 py-2 rounded-md text-sm ${activeTab === 'raid' ? 'bg-[#FCB755] text-black font-semibold' : 'bg-[#2A2A2A] text-white/80'}`}
            >
              Raid Boss
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jewels')}
              className={`px-4 py-2 rounded-md text-sm ${activeTab === 'jewels' ? 'bg-[#FCB755] text-black font-semibold' : 'bg-[#2A2A2A] text-white/80'}`}
            >
              Joias Boss
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pvp')}
              className={`px-4 py-2 rounded-md text-sm ${activeTab === 'pvp' ? 'bg-[#FCB755] text-black font-semibold' : 'bg-[#2A2A2A] text-white/80'}`}
            >
              Top PvP
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pk')}
              className={`px-4 py-2 rounded-md text-sm ${activeTab === 'pk' ? 'bg-[#FCB755] text-black font-semibold' : 'bg-[#2A2A2A] text-white/80'}`}
            >
              Top PK
            </button>
          </div>

          {loading ? (
            <div className="text-center text-white/70 py-10">Carregando rankings...</div>
          ) : (
            <div className="bg-[#232323] border border-white/10 rounded-xl p-4 sm:p-6 overflow-x-auto">
              {activeTab === 'raid' && (
                <div
                  className="h-[420px] overflow-y-scroll"
                  onScroll={(event) =>
                    loadMoreOnScroll(event, raidBosses.length, raidVisibleCount, setRaidVisibleCount, RAID_PAGE_SIZE)
                  }
                >
                  <table className="w-full min-w-[640px] text-sm">
                    <thead>
                      <tr className="text-left border-b border-white/10 text-white/70">
                        <th className="py-3 pr-4">Boss</th>
                        <th className="py-3 pr-4">Level</th>
                        <th className="py-3 pr-4">Status</th>
                        <th className="py-3">Respawn (±15 min)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleRaidBosses.length > 0 ? visibleRaidBosses.map((boss) => (
                        <tr key={boss.id} className="border-b border-white/5">
                          <td className="py-3 pr-4">{boss.name}</td>
                          <td className="py-3 pr-4">{boss.level ?? '-'}</td>
                          <td className="py-3 pr-4">{boss.status}</td>
                          <td className="py-3">{boss.respawnWindow || '-'}</td>
                        </tr>
                      )) : (
                        <tr>
                          <td className="py-6 text-center text-white/60" colSpan={4}>Ainda não há dados de Raid Boss.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'jewels' && (
                <div
                  className="h-[420px] overflow-y-scroll"
                  onScroll={(event) =>
                    loadMoreOnScroll(event, jewelReport.length, jewelVisibleCount, setJewelVisibleCount, JEWEL_PAGE_SIZE)
                  }
                >
                  <table className="w-full min-w-[640px] text-sm">
                    <thead>
                      <tr className="text-left border-b border-white/10 text-white/70">
                        <th className="py-3 pr-4">Jewel</th>
                        <th className="py-3 pr-4">Owner</th>
                        <th className="py-3 pr-4">Clan</th>
                        <th className="py-3 pr-4">Location</th>
                        <th className="py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {visibleJewelReport.length > 0 ? visibleJewelReport.map((item, index) => (
                        <tr key={`${item.jewelName}-${index}`} className="border-b border-white/5">
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-2">
                              <img
                                src={EPIC_JEWEL_ICONS[item.itemType]}
                                alt={item.jewelName}
                                className="w-10 h-10 object-contain"
                              />
                              <span>{item.jewelName}</span>
                            </div>
                          </td>
                          <td className="py-3 pr-4">{item.ownerName}</td>
                          <td className="py-3 pr-4">{item.clanName}</td>
                          <td className="py-3 pr-4">{item.location}</td>
                          <td className="py-3">{item.status}</td>
                        </tr>
                      )) : (
                        <tr>
                          <td className="py-6 text-center text-white/60" colSpan={5}>Ainda não há dados de Joias Boss.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'pvp' && (
                <div
                  className="h-[420px] overflow-y-scroll"
                  onScroll={(event) =>
                    loadMoreOnScroll(event, topPvp.length, pvpVisibleCount, setPvpVisibleCount, PVP_PAGE_SIZE)
                  }
                >
                  <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="text-left border-b border-white/10 text-white/70">
                      <th className="py-3 pr-4">#</th>
                      <th className="py-3 pr-4">Player</th>
                      <th className="py-3 pr-4">Clan</th>
                      <th className="py-3 pr-4">Class</th>
                      <th className="py-3">PvP Kills</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleTopPvp.length > 0 ? visibleTopPvp.map((player) => {
                      const classIconPath = getClassIconPath(player.classId, player.className)
                      const classRaceTooltip = getClassRaceTooltip(player)
                      return (
                        <tr key={`pvp-${player.position}-${player.charName}`} className="border-b border-white/5">
                          <td className="py-3 pr-4">{player.position}</td>
                          <td className="py-3 pr-4">{player.charName}</td>
                          <td className="py-3 pr-4">{player.clanName}</td>
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-2">
                              {classIconPath && (
                                <img
                                  src={classIconPath}
                                  alt={player.className}
                                  title={classRaceTooltip}
                                  className="w-10 h-10 object-contain rounded"
                                  onError={(e) => {
                                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                              )}
                            </div>
                          </td>
                          <td className="py-3">{player.value}</td>
                        </tr>
                      )
                    }) : (
                      <tr>
                        <td className="py-6 text-center text-white/60" colSpan={5}>Ainda não há dados de Top PvP.</td>
                      </tr>
                    )}
                  </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'pk' && (
                <div
                  className="h-[420px] overflow-y-scroll"
                  onScroll={(event) =>
                    loadMoreOnScroll(event, topPk.length, pkVisibleCount, setPkVisibleCount, PK_PAGE_SIZE)
                  }
                >
                  <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="text-left border-b border-white/10 text-white/70">
                      <th className="py-3 pr-4">#</th>
                      <th className="py-3 pr-4">Player</th>
                      <th className="py-3 pr-4">Clan</th>
                      <th className="py-3 pr-4">Class</th>
                      <th className="py-3">PK Kills</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleTopPk.length > 0 ? visibleTopPk.map((player) => {
                      const classIconPath = getClassIconPath(player.classId, player.className)
                      const classRaceTooltip = getClassRaceTooltip(player)
                      return (
                        <tr key={`pk-${player.position}-${player.charName}`} className="border-b border-white/5">
                          <td className="py-3 pr-4">{player.position}</td>
                          <td className="py-3 pr-4">{player.charName}</td>
                          <td className="py-3 pr-4">{player.clanName}</td>
                          <td className="py-3 pr-4">
                            <div className="flex items-center gap-2">
                              {classIconPath && (
                                <img
                                  src={classIconPath}
                                  alt={player.className}
                                  title={classRaceTooltip}
                                  className="w-10 h-10 object-contain rounded"
                                  onError={(e) => {
                                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                              )}
                            </div>
                          </td>
                          <td className="py-3">{player.value}</td>
                        </tr>
                      )
                    }) : (
                      <tr>
                        <td className="py-6 text-center text-white/60" colSpan={5}>Ainda não há dados de Top PK.</td>
                      </tr>
                    )}
                  </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default TopServer
