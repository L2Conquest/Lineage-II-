import { useState } from 'react'

function InformacoesServidor() {
  const [activeSection, setActiveSection] = useState('server-info')

  const sections = [
    { id: 'rates', label: 'Rates', icon: 'action227-1' },
    { id: 'features-changes', label: 'Features and changes', icon: 'action116-1' },
    { id: 'rb-respawn', label: 'RB Respawn', icon: 'Action052-1' },
    { id: 'quest-rates', label: 'Quest rates', icon: 'action007-1' },
    { id: 'soul-crystals', label: 'Soul Crystals', icon: 'action114-1' },
    { id: 'inspiration-books', label: 'Inspiration Books', icon: 'Action053-2' },
    { id: 'special-npcs', label: 'Special NPCS', icon: 'action064-1' },
    { id: 'olympiads', label: 'Olympiads', icon: 'action117-1' },
    { id: 'seven-signs', label: 'Seven Signs', icon: 'action045-1' },
    { id: 'enchant', label: 'Enchant', icon: 'action045-1' },
    { id: 'voice-commands', label: 'Voice Commands', icon: 'action045-1' },
  ]

  return (
    <section
      id="informacoes"
      className="relative min-h-screen min-h-[100dvh] md:h-screen text-white flex flex-col flex-shrink-0 overflow-hidden font-inter"
      style={{
        backgroundImage: 'url(/img/infobg.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className="absolute inset-0 bg-[#1A1A1A]/80 z-0" aria-hidden />
      <div className="flex-shrink-0 py-3 sm:py-4 px-3 sm:px-4 relative z-10">
      </div>
      <div className="flex flex-1 min-h-0 container mx-auto px-3 sm:px-4 overflow-hidden relative z-10">
        <div className="flex flex-col md:flex-row flex-1 min-h-0 w-full mx-auto gap-4 md:gap-6 mt-16 md:mt-20 overflow-hidden">
          {/* Sidebar */}
          <aside className="flex-shrink-0 w-full md:w-72 overflow-x-auto md:overflow-y-auto overflow-y-hidden font-cinzel">
            <div className="p-3 md:p-8 min-w-0">
              <h3 className="font-cinzel text-white font-bold text-base sm:text-lg mb-1 uppercase">Categories</h3>
              <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 -mx-1 md:mx-0 scrollbar-thin flex-nowrap md:flex-wrap">
                {sections.map((section) => (
                    <button
                      key={section.id}
                      onClick={() => setActiveSection(section.id)}
                      type="button"
                      className="flex items-center gap-2 md:gap-3 px-2 md:px-3 py-1.5 md:py-1 transition-all duration-200 flex-shrink-0 md:w-full rounded md:rounded-none"
                    >
                        <img 
                          src={`/icon/${section.icon}.png`} 
                          alt={section.label}
                          className="w-[28px] h-[28px] md:w-[35px] md:h-[35px] flex-shrink-0"
                        />
                        <span className={`text-xs md:text-sm whitespace-nowrap ${
                          activeSection === section.id
                            ? 'text-[#FCB755] font-bold'
                            : 'text-[#F0F0F0]'
                        }`}>{section.label}</span>
                      </button>
                ))}
                </div>
              </div>
            </aside>

            {/* Content - apenas o card selecionado, com transição */}
            <div className="informacoes-cards flex-1 min-h-0 min-w-0 relative p-3 sm:p-4 md:p-8 rounded-lg overflow-hidden font-inter">
              {/* Rates */}
              <div
                id="rates"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'rates' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action227-1.png" 
                      alt="Rates"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Server Rates</h3>
                </div>
                {/* Main Rates */}
                <div className="grid md:grid-cols-4 gap-4 mb-8">
                  <div className="bg-[#383838] p-4 rounded-lg transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src="/icon/etc_recall_exp_scroll-1.png" 
                        alt="EXP/SP"
                        className="w-[41px] h-[41px]"
                      />
                      <h4 className="font-cinzel text-lg font-bold text-white">EXP/SP x25</h4>
                    </div>
                    <p className="text-sm text-[#B0B0B0]">x7 (without vote reward or vip)</p>
                  </div>
                  
                  <div className="bg-[#383838] p-4 rounded-lg transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src="/icon/etc_adena_i00-1.png" 
                        alt="Adena"
                        className="w-[41px] h-[41px]"
                      />
                      <h4 className="font-cinzel text-lg font-bold text-white">Adena x5</h4>
                    </div>
                    <p className="text-sm text-[#B0B0B0]">x3 (without vote reward or vip)</p>
                  </div>
                  
                  <div className="bg-[#383838] p-4 rounded-lg transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src="/icon/skill4270_3-1.png" 
                        alt="Drop"
                        className="w-[41px] h-[41px]"
                      />
                      <h4 className="font-cinzel text-lg font-bold text-white">Drop x5</h4>
                    </div>
                    <p className="text-sm text-[#B0B0B0]">x3 (without vote reward or vip)</p>
                  </div>
                  
                  <div className="bg-[#383838] p-4 rounded-lg transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <img 
                        src="/icon/skill0254-1.png" 
                        alt="Spoil"
                        className="w-[41px] h-[41px]"
                      />
                      <h4 className="font-cinzel text-lg font-bold text-white">Spoil x5</h4>
                    </div>
                    <p className="text-sm text-[#B0B0B0]">x3 (without vote reward or vip)</p>
                  </div>
                </div>

                {/* Raid Boss Rates */}
                <div className="border-t border-[#383838] pt-6">
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-[#383838] p-4 rounded-lg transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <img 
                          src="/icon/skillraid_0.png" 
                          alt="RB EXP/SP"
                          className="w-[41px] h-[41px]"
                        />
                        <h4 className="font-cinzel text-lg font-bold text-white">RB EXP/SP x10</h4>
                      </div>
                      <p className="text-sm text-[#B0B0B0]">x7 (without vote reward or vip)</p>
                    </div>
                    
                    <div className="bg-[#383838] p-4 rounded-lg transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <img 
                          src="/icon/skillraid_0.png" 
                          alt="RB Drop"
                          className="w-[41px] h-[41px]"
                        />
                        <h4 className="font-cinzel text-lg font-bold text-white">RB Drop x5</h4>
                      </div>
                      <p className="text-sm text-[#B0B0B0]">x3 (without vote reward or vip)</p>
                    </div>
                    
                    <div className="bg-[#383838] p-4 rounded-lg transition-all">
                      <div className="flex items-center gap-2 mb-2">
                        <img 
                          src="/icon/skillraid_0.png" 
                          alt="Epic RB Drop"
                          className="w-[41px] h-[41px]"
                        />
                        <h4 className="font-cinzel text-lg font-bold text-white">Epic RB Drop x1</h4>
                      </div>
                      <p className="text-sm text-[#B0B0B0]">No bonuses available</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Features and changes */}
              <div
                id="features-changes"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'features-changes' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action116-1.png" 
                      alt="Features and changes"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white whitespace-nowrap">Features and changes</h3>
                </div>
                
                {/* Skills Section */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill0150-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Weight limit increased x5.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/image-89.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Skill Sweeper Festival added to Scavenger.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill1056-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Cancel (all skills with cancel effect), removes buffs for 10 seconds, then the buffs return.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill0455.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Dances and Songs returns after 60 seconds when canceled by Symbol of Noise.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill1427-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">FOI Works like GF chronicle (effect disappear on casting or hitting).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill1398_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Mana Burn and Mana Storm no longer do magic critical. Reuse delay of this skills outside olympiad is fixed (doesn't depend on casting speed).</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill3123_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Item Skill: Wild Magic passive: +100% → +50%</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill1417_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Is now a holy type skill, resisted by holy resistance.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill1323_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Nobless Blessing won't take buff slot. Fast cast for fighter classes.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill1217_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Healing dots and potions won't take buff slot.</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill4313_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Daggers will be only able to wear Light Armors (doesn't apply in olympiad)</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <img src="/icon/skill0050_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <p className="text-[#B0B0B0]">Damage of Duelist and Grand Khavatari classes during PVP has been increased (doesn't apply in olympiad)</p>
                  </div>
                </div>

                {/* Castle and Residence Skills */}
                <div className="border-t border-[#383838] pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-4">Castle and Residence Skills</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_academy_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Residence Blessing Lv. 1: Increases the following stats when owning a Clan Hall. CP/HP/MP +5%, P. atk / M. atk +2%, P. def / M. def +2%.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_academy_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Residence Blessing Lv. 2: Increases the following stats when owning a Contestable Clan Hall CP/HP/MP +5%, P. atk and M. atk +5%, P. def and M. def +5%, Atk. Speed and Cast. Speed +3%.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_crown_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Lord Blessing Lv. 1: Increases the following stats when owning a B Grade Castle. Clan Hall CP/HP/MP +5%, P. atk and M. atk +5%, P. def and M. def +5%, Atk. Speed and Cast. Speed +3%.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_crown_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Lord Blessing Lv. 2: Increases the following stats when owning a A Grade Castle. Clan Hall CP/HP/MP +7%, P. atk and M. atk +5%, P. def and M. def +5%, Atk. Speed and Cast. Speed +4%.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_crown_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Lord Blessing Lv. 3: Increases the following stats when owning a S Grade Castle. Clan Hall CP/HP/MP +10%, P. atk and M. atk +7%, P. def and M. def +7%, Atk. Speed and Cast. Speed +4%.</p>
                    </div>
                  </div>
                </div>

                {/* Items */}
                <div className="border-t border-[#383838] pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-4">Items</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <img src="/icon/etc_scroll_of_resurrection_i01-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Blessed Scroll of Resurection has 1 minute cooldown (reuse).</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/etc_reagent_blue_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">MP potions (500 + 500 over 9s dot, reuse time 10s).</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_ring_of_core_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Core ring gives additional bonus +1 STR.</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <img src="/icon/accessory_earring_of_orfen_i00_0.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <p className="text-[#B0B0B0]">Orfen Earring gives additional bonus +1 INT.</p>
                    </div>
                  </div>
                </div>

                {/* Buffs */}
                <div className="border-t border-[#383838] pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-4">Buffs</h4>
                  <div className="space-y-3">
                    <div>
                      <p className="text-[#B0B0B0] mb-2">Buff slots 20+4 (buff duration 2h, selfbuffs retail)</p>
                      <div className="flex items-center gap-2 mb-2">
                        <img src="/icon/buff24-1-300x51.png" alt="" className="h-12" />
                        <span className="text-white text-xl">+</span>
                        <img src="/icon/Buff4-1.png" alt="" className="h-12" />
                      </div>
                    </div>
                    <p className="text-[#B0B0B0]">Malaria, flu, rheuma you can only get in Hot Springs, they work as debuffs, cleansable, no longer in the npcbuffer.</p>
                    <p className="text-[#B0B0B0]">Buff block skill– To avoid buffs from non party members.</p>
                  </div>
                </div>

                {/* Clans and Party */}
                <div className="border-t border-[#383838] pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-4">Clans and Party</h4>
                  <ul className="space-y-2 text-[#B0B0B0] list-disc list-inside">
                    <li>Max clans in alliance 2.</li>
                    <li>Clan size: 60 (40 main + 10 per each Royal Guard). Each Royal Guard can hold 10 players and you can unlock them at clan level 6. Each royal guard costs 20.000 reputation to be created.</li>
                    <li>Academy slots: 20.</li>
                    <li>Clan penalty 15 minutes.</li>
                    <li>Clan skills for all members.</li>
                    <li>Weekly Clan reward system (from classic), by hunting monsters clan can reach up to 4 levels of reward and all clan members get 1 reward box per level.</li>
                  </ul>
                </div>

                {/* Profession / Subclass / Nobless */}
                <div className="border-t border-[#383838] pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-4">Profession / Subclass / Nobless</h4>
                  <ul className="space-y-2 text-[#B0B0B0] list-disc list-inside">
                    <li>First class change <span className="text-[#FCB755] font-bold">FREE</span>.</li>
                    <li>Second class change <span className="text-[#FCB755] font-bold">FREE</span>.</li>
                    <li>Third class change QUEST.</li>
                    <li>Subclass QUEST (sub class raid boss respawn time is 8h + 1 random), once you have Pipete you can exchange for Red Pipete for <span className="text-[#FCB755] font-bold">FREE</span> in gmshop). This way everyone can make subclass without going to Baium.</li>
                    <li>Nobless QUEST, supplier of reagents quest (for monstone shard and hellfire oil) has been increased x3 rates.</li>
                    <li>Barakiel, if you kill barakiel on this step of the quest you will get the staff, if you don't last hit the raid you will get a staff fragment instead, with 15 fragments you automatically get the staff and can finish the quest. This means that even failing barakiel you always progress.</li>
                  </ul>
                </div>

                {/* Other */}
                <div className="border-t border-[#383838] pt-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-4">Other</h4>
                  <ul className="space-y-2 text-[#B0B0B0] list-disc list-inside">
                    <li>Missions system (from Classic), you can get rewards by completing daily/weekly/one-time missions like killing monsters, raids, players on pvp, epics, collecting certain items…</li>
                    <li>Attendance Check (from Classic), get rewards by log in every day</li>
                  </ul>
                </div>
              </div>

              {/* RB Respawn */}
              <div
                id="rb-respawn"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'rb-respawn' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/Action052-1.png" 
                      alt="RB Respawn"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Raid Boss Respawn Times</h3>
                </div>

                {/* General Raid Categories */}
                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  <div className="bg-[#383838] p-4 rounded-lg">
                    <h4 className="font-cinzel text-lg font-bold text-white mb-2">Common Raids</h4>
                  </div>
                  <div className="bg-[#383838] p-4 rounded-lg">
                    <h4 className="font-cinzel text-lg font-bold text-white mb-2">Sub class Raids</h4>
                  </div>
                </div>

                {/* Regular Raid Bosses */}
                <div className="grid grid-cols-3 mb-8" style={{ gap: '20px 30px' }}>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}>
                    <img src="/icon/Frame-47090.png" alt="Barakiel" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <h4 className="font-cinzel text-lg font-bold text-white">Barakiel</h4>
                    </div>
                  </div>

                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}>
                    <img src="/icon/Frame-47089.png" alt="Anakim/Lilith" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <h4 className="font-cinzel text-lg font-bold text-white">Anakim/Lilith</h4>
                      <p className="text-sm text-white mb-1">(only one appears depending wich team win seven signs)</p>
                    </div>
                  </div>

                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}>
                    <img src="/icon/KetrasChiefBrakki.jpg" alt="Ketra's Chief Brakki" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <h4 className="font-cinzel text-lg font-bold text-white">Ketra's Chief Brakki</h4>
                      <p className="text-sm text-white mb-1">(ls/enchants/bog/buff book, A/S items drop)</p>

                    </div>
                  </div>

                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}>
                    <img src="/icon/VarkasChiefHorus.jpg" alt="Varka's Chief Horus" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <h4 className="font-cinzel text-lg font-bold text-white">Varka's Chief Horus</h4>
                      <p className="text-sm text-white mb-1">(ls/enchants/bog/buff book, A/S items drop)</p>

                    </div>
                  </div>

                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}>
                    <img src="/icon/Ember.jpg" alt="Ember" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <h4 className="font-cinzel text-lg font-bold text-white">Ember</h4>
                      <p className="text-sm text-white mb-1">(ls/enchants/bog/buff book, A/S items drop)</p>

                    </div>
                  </div>

                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}>
                    <img src="/icon/CherubGalaxia.jpg" alt="Cherub Galaxia" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 p-4 flex flex-col justify-between">
                      <h4 className="font-cinzel text-lg font-bold text-white">Cherub Galaxia</h4>
                      <p className="text-sm text-white mb-1">(ls/enchants/bog/buff book, A/S items drop)</p>

                    </div>
                  </div>
                </div>

                {/* Tyrannosaurus - Full Width */}
                <div className="relative bg-[#383838] rounded-lg overflow-hidden mb-8" style={{ width: '897px', height: '122px' }}>
                  <img src="/icon/Frame-47091-1.png" alt="Tyrannosaurus" style={{ width: '897px', height: '122px', objectFit: 'cover' }} className="" />
                  <div className="absolute inset-0 p-4 flex flex-col justify-between">
                    <h4 className="font-cinzel text-xl font-bold text-white">Tyrannosaurus</h4>
                    <p className="text-sm text-white">15 minutes (top LS drop)</p>
                  </div>
                </div>

                {/* Epic Bosses Section */}
                <div className="border-t border-[#383838] pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-white mb-2">Epic boss (all epics dead on launch)</h4>
                  <p className="text-[#B0B0B0] mb-4">PVP area inside and outside</p>
                  
                  <div className="grid grid-cols-3" style={{ gap: '20px 30px' }}>
                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47090-1.png" alt="Queen Ant" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Queen Ant (lvl 40)</h4>

                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47088-1.png" alt="Core" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Core (lvl 50)</h4>

                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47089-1.png" alt="Orfen" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Orfen (lvl 50)</h4>

                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47092-1.png" alt="Baium" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Baium (lvl 80)</h4>

                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47093-1.png" alt="Antharas" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Antharas (lvl 80)</h4>
                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47091-2.png" alt="Valakas" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Valakas (lvl 85)</h4>
                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47091-1-1.png" alt="Zaken" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Zaken (lvl 80)</h4>
                      </div>
                    </div>

                    <div className="relative bg-[#383838] rounded-lg overflow-hidden col-span-2" style={{ height: '122px' }}>
                      <img src="/icon/Frame-47094.png" alt="Frintezza" className="w-full h-full object-cover" />
                      <div className="absolute inset-0 p-4 flex flex-col justify-between">
                        <h4 className="font-cinzel text-lg font-bold text-white">Frintezza (lvl 85)</h4>
                        <p className="text-sm text-white mb-1">Need CC of 4 party and 7 people in each party min to join the lair, max is 5 party of 9 people each</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Additional Info */}
                <div className="border-t border-[#383838] pt-6">
                  <p className="text-[#B0B0B0]">Queen ant, Core, Orfen and Zaken drops A/S grade items too.</p>
                </div>
              </div>

              {/* Quest rates */}
              <div
                id="quest-rates"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'quest-rates' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action007-1.png" 
                      alt="Quest rates"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Quest rates</h3>
                </div>

                {/* Resources quests */}
                <div className="border-b border-[#404040] pt-6 pb-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-[#FCB755] mb-4">Resources quests</h4>
                  <div className="flex items-start gap-3 mb-2">
                    <img src="/icon/etc_fang_red_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                    <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                      <li>The Zero Hour <span className="font-bold text-white">x2</span></li>
                      <li>Golden Ram Mercenary <span className="font-bold text-white">x2</span></li>
                    </ul>
                  </div>
                </div>

                {/* Other */}
                <div className="pt-6 mb-6">
                  <h4 className="font-cinzel text-xl font-bold text-[#FCB755] mb-4">Other</h4>
                  
                  <div className="mb-6 pb-6 border-b border-[#404040]">
                    <h5 className="text-[#CCCCCC] font-semibold mb-2">Catacomb quests:</h5>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/etc_scroll_gray_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>Yoke of the Past <span className="font-bold text-white">x2</span></li>
                      </ul>
                    </div>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/etc_broken_crystal_blue_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>In Search of Fragments of Dimension <span className="font-bold text-white">x2</span></li>
                      </ul>
                    </div>
                  </div>

                  <div className="mb-4">
                    <h5 className="text-[#CCCCCC] font-semibold mb-2">Prof / Subclass quests:</h5>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/etc_eyeball_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>The finest Ingredients <span className="font-bold text-white">x3</span></li>
                        <li>3rd class Halisha Marks drop <span className="font-bold text-white">x3</span></li>
                      </ul>
                    </div>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/etc_mithril_ore_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>Supplier of reagents <span className="font-bold text-white">x3</span></li>
                      </ul>
                    </div>
                  </div>

                  <div className="mb-0">
                    <h5 className="text-[#CCCCCC] font-semibold mb-2">Epic quests:</h5>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/accessory_necklace_of_valakas_i00-1-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>Into the flames <span className="font-bold text-white">x3</span></li>
                      </ul>
                    </div>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/accessory_earring_of_antaras_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>Audience with the land dragon <span className="font-bold text-white">x3</span></li>
                      </ul>
                    </div>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/accessory_ring_of_baium_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>An Arrogant Search <span className="font-bold text-white">x3</span> (don't need to hit with bare hands to make blood fabric, only need to kill the monsters)</li>
                      </ul>
                    </div>
                    <div className="flex items-start gap-3 mb-2">
                      <img src="/icon/accessory_necklace_of_frintessa_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-1" />
                      <ul className="text-[#B0B0B0] list-disc list-inside space-y-1">
                        <li>Last Imperial Prince <span className="font-bold text-white">x3</span></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              {/* Soul Crystals */}
              <div
                id="soul-crystals"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'soul-crystals' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-2 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/skill0018_0.png" 
                      alt="Soul Crystals"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-3xl font-bold text-white">Soul Crystals</h3>
                    <p className="text-sm text-[#A0A0A0] mt-1 underline">Any other method not listed here works by default/retail</p>
                  </div>
                </div>
                <h4 className="font-cinzel text-xl font-bold text-[#CCCCCC] mb-4">Level up crystals to 11, 12, 13</h4>
                <ul className="text-[#B0B0B0] list-disc list-inside space-y-2">
                  <li>All epics can level up crystals for the whole party (Queen Ant, Core, Orfen, Zaken, Baium, Antharas, Valakas, Frintezza).</li>
                  <li>Bosses in PVP zone: Master Anays, High Priest Van Halter.</li>
                  <li>Anakim/Lilith, Uruka.</li>
                  <li>You can get level 11, 12, 13 crystals from Event Shop by using Medals that you can earn in events.</li>
                  <li>You can level up crystals in Rift, but only 1 party can challenge Anakazel at the same time (if one party is in the boss, you need wait them to go out).</li>
                  <li>You can level up crystals in Primeval Island by killing tyrannosaurus with 10% chance for the person who cast the crystal and makes last hit.</li>
                </ul>
              </div>

              {/* Divine Inspiration Books */}
              <div
                id="inspiration-books"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'inspiration-books' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/etc_scroll_gray_i00-1.png" 
                      alt="Divine Inspiration Books"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Divine Inspiration Books</h3>
                </div>
                <h4 className="font-cinzel text-xl font-bold text-[#CCCCCC] mb-4">3rd and 4th book</h4>
                <ul className="text-[#B0B0B0] list-disc list-inside space-y-2">
                  <li>Epics (Queen Ant, Core, Orfen, Zaken)</li>
                  <li>Bosses in PVP zone (Master Anays, High Priest Van Halter, Queen Shyeed, Uruka)</li>
                  <li>You can buy all books in the Shop for adena</li>
                  <li>You can exchange event medals (earn in events) for books</li>
                  <li>Rest is retail (bosses, olympiad, black market of mammon...)</li>
                </ul>
              </div>

              {/* Special NPCS */}
              <div
                id="special-npcs"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'special-npcs' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-2 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action064-1.png" 
                      alt="Special NPCS"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-3xl font-bold text-white">Special NPCS</h3>
                    <p className="text-sm text-[#A0A0A0] mt-1">One NPC Maria</p>
                  </div>
                </div>
                <p className="text-[#CCCCCC] font-bold mb-6">All this is available in one NPC called Maria that you can find in every town</p>
                <div className="flex gap-6 flex-col md:flex-row">
                  <div className="flex-shrink-0">
                    <img 
                      src="/icon/Rectangle-12.png" 
                      alt="Maria" 
                      className="max-w-[200px] h-auto object-contain"
                    />
                  </div>
                  <div className="flex-1 space-y-4 text-[#B0B0B0]">
                    <p><span className="font-bold text-[#FCB755]">Buffer:</span> all buffs, including pet buffs, resistances... Duration 2 hours.</p>
                    <p><span className="font-bold text-[#FCB755]">Raid Information:</span> Time of dead and next respawn.</p>
                    <p><span className="font-bold text-[#FCB755]">Shop:</span> up to C grade armors, jewels and weapons. Misc items and more!</p>
                    <p><span className="font-bold text-[#FCB755]">Event shop:</span> you can purchase many valueable items like enchants, book of giants, life stones, Soul crystals.. Earn event medals by participating in events</p>
                    <p><span className="font-bold text-[#FCB755]">Services:</span> Maria offers multiple services such as warehouse, clan warehouse, server information...</p>
                  </div>
                </div>
              </div>

              {/* Olympiads */}
              <div
                id="olympiads"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'olympiads' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-2 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action117-1.png" 
                      alt="Olympiads"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <div>
                    <h3 className="font-cinzel text-3xl font-bold text-white">Olympiads</h3>
                    <p className="text-sm text-[#A0A0A0] mt-1">Cycle: 7 days</p>
                  </div>
                </div>
                <div className="space-y-3 text-[#B0B0B0] mb-6">
                  <p><span className="text-[#CCCCCC]">First cycle starts:</span> <span className="font-bold text-white">01/05</span></p>
                  <p><span className="text-[#CCCCCC]">Period:</span> <span className="font-bold text-white">Segunda, Quarta e Sábado</span></p>
                  <p><span className="text-[#CCCCCC]">Limit of Combats:</span> <span className="font-bold text-white">20 per day</span></p>
                  <p><span className="text-[#CCCCCC]">Daily Mission:</span> <span className="text-white">Reward for participate in 10 combats (win or lose)</span></p>
                  <p><span className="text-[#CCCCCC]">Limite Enchant Olly:</span> <span className="text-white">+8</span></p>
                </div>
                <div className="border-t border-[#404040] pt-6">
                </div>
              </div>
              {/* Seven Signs */}
              <div
                id="seven-signs"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'seven-signs' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action045-1.png" 
                      alt="Seven Signs"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Seven Signs</h3>
                </div>

                {/* Quest Period */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex-shrink-0 md:w-40">
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Quest Period:</h4>
                  </div>
                  <div className="text-[#B0B0B0] flex-1 min-w-0">
                    <p className="font-bold text-white">Monday 18:00 – Friday 18:00</p>
                    <p className="text-sm text-[#A0A0A0] mt-1">(you can register to join catacombs and necropolis and farm Seal Stones)</p>
                  </div>
                </div>

                {/* Reward Period */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex-shrink-0 md:w-40">
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Reward Period:</h4>
                  </div>
                  <div className="text-[#B0B0B0] flex-1 min-w-0">
                    <p className="font-bold text-white">Friday 18:00 - Monday 18:00</p>
                    <p className="text-sm text-[#A0A0A0] mt-1">(you can use mammon NPCs and exchange seal stones for AA)</p>
                  </div>
                </div>

                {/* Dawn or Dusk NPCs */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex-shrink-0 md:w-40">
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Dawn or Dusk NPCs</h4>
                  </div>
                  <div className="text-[#B0B0B0] flex-1 min-w-0">
                    <p>To be able to join catacombs and necropolis you need to register in the <span className="font-bold text-white">Dawn or Dusk NPCs</span> from monday to friday</p>
                  </div>
                </div>

                {/* Mammon NPCs */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex-shrink-0 md:w-40">
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Mammon NPCs</h4>
                  </div>
                  <div className="text-[#B0B0B0] flex-1 min-w-0">
                    <p>in Giran Town and all players will be able to use it regardless of the 7s results from Friday to Monday.</p>
                  </div>
                </div>
              </div>

              {/* Enchant */}
              <div
                id="enchant"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'enchant' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action045-1.png" 
                      alt="Enchant"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Enchant</h3>
                </div>

                {/* Warrior weapons */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex items-start gap-3 flex-shrink-0 md:w-48">
                    <img src="/icon/weapon_sword_of_ipos_i00.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-0.5" />
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Warrior weapons:</h4>
                  </div>
                  <ul className="text-[#B0B0B0] list-disc list-inside space-y-2 flex-1 min-w-0">
                    <li>From <span className="font-bold text-white">+0 to +3</span>: 100 %</li>
                    <li>From <span className="font-bold text-white">+3 to +8</span>: 50 %</li>
                    <li>From <span className="font-bold text-white">+15 to +12</span>: 30 %</li>
                  </ul>
                </div>

                {/* Mage weapons */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex items-start gap-3 flex-shrink-0 md:w-48">
                    <img src="/icon/weapon_crystal_of_deamon_i00.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-0.5" />
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Mage weapons:</h4>
                  </div>
                  <ul className="text-[#B0B0B0] list-disc list-inside space-y-2 flex-1 min-w-0">
                    <li>From <span className="font-bold text-white">+0 to +3</span>: 100 %</li>
                    <li>From <span className="font-bold text-white">+3 to +8</span>: 40 %</li>
                    <li>From <span className="font-bold text-white">+15 to +12</span>: 20 %</li>
                  </ul>
                </div>

                {/* Armors (full body) */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-6 pb-6 mb-6 border-b border-[#404040]">
                  <div className="flex items-start gap-3 flex-shrink-0 md:w-48">
                    <img src="/icon/armor_t77_ul_i00.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-0.5" />
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Armors (full body):</h4>
                  </div>
                  <ul className="text-[#B0B0B0] list-disc list-inside space-y-2 flex-1 min-w-0">
                    <li>From <span className="font-bold text-white">+0 to +4</span>: 100 %</li>
                    <li>From <span className="font-bold text-white">+4 to +5</span>: 66.6 %</li>
                    <li>From <span className="font-bold text-white">+5 to +6</span>: 33.3 %</li>
                    <li>From <span className="font-bold text-white">+6 to +7</span>: 25 %</li>
                    <li>From <span className="font-bold text-white">+7 to +8</span>: 20 %</li>
                    <li>From <span className="font-bold text-white">+8 to +9</span>: 16.6 %</li>
                    <li>From <span className="font-bold text-white">+9 to +10</span>: 14.2 %</li>
                  </ul>
                </div>

                {/* Armors and Accessory */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-6 pt-6 mb-0">
                  <div className="flex items-start gap-3 flex-shrink-0 md:w-48">
                    <div className="flex gap-1">
                      <img src="/icon/armor_t79_u_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-0.5" />
                      <img src="/icon/Accessory_tateossian_necklace_i00-1.png" alt="" className="w-[41px] h-[41px] flex-shrink-0 mt-0.5" />
                    </div>
                    <h4 className="font-cinzel text-xl font-bold text-[#FCB755]">Armors and Accessory:</h4>
                  </div>
                  <ul className="text-[#B0B0B0] list-disc list-inside space-y-2 flex-1 min-w-0">
                    <li>From <span className="font-bold text-white">+0 to +3</span>: 100 %</li>
                    <li>From <span className="font-bold text-white">+3 to +4</span>: 66.6 %</li>
                    <li>From <span className="font-bold text-white">+4 to +5</span>: 33.3 %</li>
                    <li>From <span className="font-bold text-white">+5 to +6</span>: 25 %</li>
                    <li>From <span className="font-bold text-white">+6 to +7</span>: 20 %</li>
                    <li>From <span className="font-bold text-white">+7 to +8</span>: 16.6 %</li>
                    <li>From <span className="font-bold text-white">+8 to +9</span>: 14.2 %</li>
                    <li>From <span className="font-bold text-white">+9 to +10</span>: 12.5 %</li>
                  </ul>
                </div>
              </div>

              {/* Voice Commands */}
              <div
                id="voice-commands"
                className={`absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A] transition-opacity duration-300 ease-in-out ${activeSection !== 'voice-commands' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
              >
                <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute w-[41px] h-[41px] bg-[#2A2A2A] rounded-full"></div>
                    <img 
                      src="/icon/action045-1.png" 
                      alt="Voice Commands"
                      className="w-[41px] h-[41px] relative z-10"
                    />
                  </div>
                  <h3 className="font-cinzel text-3xl font-bold text-white">Voice Commands</h3>
                </div>

                <div className="border-t border-[#404040]">
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">alt+click</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">to remove buffs</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.acp</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">auto potions menu.</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.cfg</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">opens a menu with many interesting settings</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.exp</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">command to block the experience earning.</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.aoe</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">turns on and off the aoe skills animations for better performance during pvps</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.shots</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">turns on and off the shots animations for better performance during pvps</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.fastload</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">turns on and off faster load of characters around you but decreases performance</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.lock/.unlock</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">commands to limit your character trades/damaging actions when used by other players</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.castbar</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">command to show or hide the skill cast bar in the screen</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.chances</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">shows in debuff landrate in the system message window</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.suits / .agats / .cloaks /</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">disable or enable cosmetics</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-2 md:gap-6 py-3 border-b border-[#404040]">
                    <div className="flex-shrink-0 md:w-48"><code className="text-[#FCB755] font-mono text-sm">.trycosmetic</code></div>
                    <div className="text-[#B0B0B0] flex-1 min-w-0">allows to try all the cosmetics from the shop to see how they look before buying</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  )
}

export default InformacoesServidor
