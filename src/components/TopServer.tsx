import { useEffect, useState } from 'react'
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

function TopServer() {
  const [raidBosses, setRaidBosses] = useState<RaidBossRankItem[]>([])
  const [jewelReport, setJewelReport] = useState<BossJewelRankItem[]>([])
  const [topPvp, setTopPvp] = useState<PvpPkRankItem[]>([])
  const [topPk, setTopPk] = useState<PvpPkRankItem[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState<'raid' | 'jewels' | 'pvp' | 'pk'>('raid')

  useEffect(() => {
    let mounted = true

    async function loadData() {
      try {
        setLoading(true)
        const [raid, jewels, pvp, pk] = await Promise.all([
          getRaidBossStatus(),
          getBossJewelReport(),
          getTopPvp(),
          getTopPk(),
        ])

        if (!mounted) return
        setRaidBosses(raid.raidBosses ?? [])
        setJewelReport(jewels.jewels ?? [])
        setTopPvp(pvp.ranking ?? [])
        setTopPk(pk.ranking ?? [])
      } catch (error) {
        console.error('Erro ao carregar Top Server:', error)
      } finally {
        if (mounted) setLoading(false)
      }
    }

    loadData()
    return () => {
      mounted = false
    }
  }, [])

  return (
    <section id="top-server" className="relative min-h-screen min-h-[100dvh] bg-[#1A1A1A] text-white py-24">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-3">Top Server</h2>
          <p className="text-center text-white/70 mb-10">
            Rankings preparados para dados reais do banco Aegis (com mock para apresentacao).
          </p>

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
                <table className="w-full min-w-[640px] text-sm">
                  <thead>
                    <tr className="text-left border-b border-white/10 text-white/70">
                      <th className="py-3 pr-4">ID</th>
                      <th className="py-3 pr-4">Boss</th>
                      <th className="py-3 pr-4">Status</th>
                      <th className="py-3">Respawn</th>
                    </tr>
                  </thead>
                  <tbody>
                    {raidBosses.map((boss) => (
                      <tr key={boss.id} className="border-b border-white/5">
                        <td className="py-3 pr-4">{boss.id}</td>
                        <td className="py-3 pr-4">{boss.name}</td>
                        <td className="py-3 pr-4">{boss.status}</td>
                        <td className="py-3">{boss.respawnWindow || '-'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {activeTab === 'jewels' && (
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
                    {jewelReport.map((item, index) => (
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
                    ))}
                  </tbody>
                </table>
              )}

              {activeTab === 'pvp' && (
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
                    {topPvp.map((player) => {
                      const classIconPath = getClassIconPath(player.classId, player.className)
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
                                  title={player.className}
                                  className="w-8 h-8 object-contain rounded"
                                  onError={(e) => {
                                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                              )}
                              <span title={player.className}>{player.className}</span>
                            </div>
                          </td>
                          <td className="py-3">{player.value}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}

              {activeTab === 'pk' && (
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
                    {topPk.map((player) => {
                      const classIconPath = getClassIconPath(player.classId, player.className)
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
                                  title={player.className}
                                  className="w-8 h-8 object-contain rounded"
                                  onError={(e) => {
                                    ;(e.currentTarget as HTMLImageElement).style.display = 'none'
                                  }}
                                />
                              )}
                              <span title={player.className}>{player.className}</span>
                            </div>
                          </td>
                          <td className="py-3">{player.value}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default TopServer
