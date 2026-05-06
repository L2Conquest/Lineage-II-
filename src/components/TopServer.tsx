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

  const tabBaseClass = 'inline-flex items-center justify-center gap-2 min-w-[96px] px-4 py-2 rounded-xl text-[11px] sm:text-xs font-cinzel font-bold tracking-wide uppercase border transition-all duration-300 backdrop-blur-xl hover:-translate-y-0.5'
  const tabActiveClass = 'border-[#E8C97A]/70 bg-gradient-to-b from-[#D8B75A] to-[#8C681C] text-white shadow-[0_0_22px_rgba(200,168,75,0.30)] brightness-110'
  const tabInactiveClass = 'border-white/10 bg-black/25 text-white/72 shadow-2xl hover:border-[#C8A84B]/50 hover:bg-black/35 hover:text-[#F4D27A]'
  const scrollPanelClass = 'h-[360px] md:h-[390px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-white/20 scrollbar-track-transparent'
  const tableClass = 'w-full min-w-[640px] text-sm font-inter'
  const tableHeadClass = 'text-left border-b border-[#C8A84B]/20 text-[#F4D27A] uppercase tracking-wide text-xs font-cinzel'
  const tableRowClass = 'border-b border-white/5 text-white/76 hover:bg-white/[0.035] transition-colors'
  const tableCellClass = 'py-4 pr-4'
  const emptyClass = 'py-16 text-center text-white/58 font-cinzel tracking-wide'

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
    <section
      id="top-server"
      className="relative min-h-screen min-h-[100dvh] text-white py-20 md:py-24 overflow-hidden font-cinzel"
      style={{
        backgroundImage: 'url(/img/bgtopserver.jpeg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-black/40 z-0" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08)_0%,rgba(0,0,0,0.16)_42%,rgba(0,0,0,0.55)_100%)] z-0" aria-hidden />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 md:mb-10">
            <h2 className="text-4xl md:text-6xl font-bold text-white tracking-wide leading-none drop-shadow-[0_0_12px_rgba(255,255,255,0.12)]">
              Top Server
            </h2>

            <div className="flex items-center justify-center gap-3 my-4 text-[#C8A84B]">
              <span className="h-px w-20 bg-gradient-to-r from-transparent to-[#C8A84B]/65" />
              <span className="text-base leading-none">◆</span>
              <span className="h-px w-20 bg-gradient-to-l from-transparent to-[#C8A84B]/65" />
            </div>

            <p className="text-center text-white/72 text-sm sm:text-base font-inter">
              Rankings em tempo real do servidor Eregion.
            </p>
          </div>

          {loadError && (
            <div className="mb-6 rounded-2xl border border-red-400/20 bg-red-500/10 backdrop-blur-md px-5 py-4 text-sm text-red-100 font-inter shadow-2xl">
              {loadError}
            </div>
          )}

          <div className="flex flex-wrap gap-3 mb-7 justify-center">
            <button
              type="button"
              onClick={() => setActiveTab('raid')}
              className={`${tabBaseClass} ${activeTab === 'raid' ? tabActiveClass : tabInactiveClass}`}
            >
              <span className="text-[10px] leading-none text-current/80">◆</span>
              Raid Boss
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('jewels')}
              className={`${tabBaseClass} ${activeTab === 'jewels' ? tabActiveClass : tabInactiveClass}`}
            >
              <span className="text-[10px] leading-none text-current/80">◆</span>
              Joias Boss
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pvp')}
              className={`${tabBaseClass} ${activeTab === 'pvp' ? tabActiveClass : tabInactiveClass}`}
            >
              <span className="text-[10px] leading-none text-current/80">◆</span>
              Top PvP
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pk')}
              className={`${tabBaseClass} ${activeTab === 'pk' ? tabActiveClass : tabInactiveClass}`}
            >
              <span className="text-[10px] leading-none text-current/80">◆</span>
              Top PK
            </button>
          </div>

          {loading ? (
            <div className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-xl py-16 text-center text-white/70 font-inter shadow-2xl">
              Carregando rankings...
            </div>
          ) : (
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/26 backdrop-blur-xl p-4 sm:p-6 shadow-[0_0_35px_rgba(200,168,75,0.08)]">
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.018] via-transparent to-black/18 pointer-events-none" aria-hidden />
              <div className="relative overflow-x-auto">
                {activeTab === 'raid' && (
                  <div
                    className={scrollPanelClass}
                    onScroll={(event) =>
                      loadMoreOnScroll(event, raidBosses.length, raidVisibleCount, setRaidVisibleCount, RAID_PAGE_SIZE)
                    }
                  >
                    <table className={tableClass}>
                      <thead>
                        <tr className={tableHeadClass}>
                          <th className="py-4 pr-4">Boss</th>
                          <th className="py-4 pr-4">Level</th>
                          <th className="py-4 pr-4">Status</th>
                          <th className="py-4">Respawn (±15 min)</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleRaidBosses.length > 0 ? visibleRaidBosses.map((boss) => (
                          <tr key={boss.id} className={tableRowClass}>
                            <td className={`${tableCellClass} text-white/88 font-medium`}>{boss.name}</td>
                            <td className={tableCellClass}>{boss.level ?? '-'}</td>
                            <td className={tableCellClass}>{boss.status}</td>
                            <td className="py-4">{boss.respawnWindow || '-'}</td>
                          </tr>
                        )) : (
                          <tr>
                            <td className={emptyClass} colSpan={4}>Ainda não há dados de Raid Boss.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'jewels' && (
                  <div
                    className={scrollPanelClass}
                    onScroll={(event) =>
                      loadMoreOnScroll(event, jewelReport.length, jewelVisibleCount, setJewelVisibleCount, JEWEL_PAGE_SIZE)
                    }
                  >
                    <table className={tableClass}>
                      <thead>
                        <tr className={tableHeadClass}>
                          <th className="py-4 pr-4">Jewel</th>
                          <th className="py-4 pr-4">Owner</th>
                          <th className="py-4 pr-4">Clan</th>
                          <th className="py-4 pr-4">Location</th>
                          <th className="py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleJewelReport.length > 0 ? visibleJewelReport.map((item, index) => (
                          <tr key={`${item.jewelName}-${index}`} className={tableRowClass}>
                            <td className={tableCellClass}>
                              <div className="flex items-center gap-3">
                                <img
                                  src={EPIC_JEWEL_ICONS[item.itemType]}
                                  alt={item.jewelName}
                                  className="w-10 h-10 object-contain rounded-lg border border-white/10 bg-black/25 p-1"
                                />
                                <span className="text-white/88 font-medium">{item.jewelName}</span>
                              </div>
                            </td>
                            <td className={tableCellClass}>{item.ownerName}</td>
                            <td className={tableCellClass}>{item.clanName}</td>
                            <td className={tableCellClass}>{item.location}</td>
                            <td className="py-4">{item.status}</td>
                          </tr>
                        )) : (
                          <tr>
                            <td className={emptyClass} colSpan={5}>Ainda não há dados de Joias Boss.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'pvp' && (
                  <div
                    className={scrollPanelClass}
                    onScroll={(event) =>
                      loadMoreOnScroll(event, topPvp.length, pvpVisibleCount, setPvpVisibleCount, PVP_PAGE_SIZE)
                    }
                  >
                    <table className={tableClass}>
                      <thead>
                        <tr className={tableHeadClass}>
                          <th className="py-4 pr-4">#</th>
                          <th className="py-4 pr-4">Player</th>
                          <th className="py-4 pr-4">Clan</th>
                          <th className="py-4 pr-4">Class</th>
                          <th className="py-4">PvP Kills</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleTopPvp.length > 0 ? visibleTopPvp.map((player) => {
                          const classIconPath = getClassIconPath(player.classId, player.className)
                          const classRaceTooltip = getClassRaceTooltip(player)
                          return (
                            <tr key={`pvp-${player.position}-${player.charName}`} className={tableRowClass}>
                              <td className={`${tableCellClass} text-[#F4D27A] font-bold`}>{player.position}</td>
                              <td className={`${tableCellClass} text-white/88 font-medium`}>{player.charName}</td>
                              <td className={tableCellClass}>{player.clanName}</td>
                              <td className={tableCellClass}>
                                <div className="flex items-center gap-2">
                                  {classIconPath && (
                                    <img
                                      src={classIconPath}
                                      alt={player.className}
                                      title={classRaceTooltip}
                                      className="w-10 h-10 object-contain rounded-lg border border-white/10 bg-black/25 p-1"
                                      onError={(e) => {
                                        ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                                      }}
                                    />
                                  )}
                                </div>
                              </td>
                              <td className="py-4 text-[#F4D27A] font-bold">{player.value}</td>
                            </tr>
                          )
                        }) : (
                          <tr>
                            <td className={emptyClass} colSpan={5}>Ainda não há dados de Top PvP.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}

                {activeTab === 'pk' && (
                  <div
                    className={scrollPanelClass}
                    onScroll={(event) =>
                      loadMoreOnScroll(event, topPk.length, pkVisibleCount, setPkVisibleCount, PK_PAGE_SIZE)
                    }
                  >
                    <table className={tableClass}>
                      <thead>
                        <tr className={tableHeadClass}>
                          <th className="py-4 pr-4">#</th>
                          <th className="py-4 pr-4">Player</th>
                          <th className="py-4 pr-4">Clan</th>
                          <th className="py-4 pr-4">Class</th>
                          <th className="py-4">PK Kills</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleTopPk.length > 0 ? visibleTopPk.map((player) => {
                          const classIconPath = getClassIconPath(player.classId, player.className)
                          const classRaceTooltip = getClassRaceTooltip(player)
                          return (
                            <tr key={`pk-${player.position}-${player.charName}`} className={tableRowClass}>
                              <td className={`${tableCellClass} text-[#F4D27A] font-bold`}>{player.position}</td>
                              <td className={`${tableCellClass} text-white/88 font-medium`}>{player.charName}</td>
                              <td className={tableCellClass}>{player.clanName}</td>
                              <td className={tableCellClass}>
                                <div className="flex items-center gap-2">
                                  {classIconPath && (
                                    <img
                                      src={classIconPath}
                                      alt={player.className}
                                      title={classRaceTooltip}
                                      className="w-10 h-10 object-contain rounded-lg border border-white/10 bg-black/25 p-1"
                                      onError={(e) => {
                                        ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                                      }}
                                    />
                                  )}
                                </div>
                              </td>
                              <td className="py-4 text-[#F4D27A] font-bold">{player.value}</td>
                            </tr>
                          )
                        }) : (
                          <tr>
                            <td className={emptyClass} colSpan={5}>Ainda não há dados de Top PK.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default TopServer
