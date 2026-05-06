import { useState } from 'react'
import ClassBalance from './ClassBalance'

// ─── Shared UI primitives ────────────────────────────────────────────────────

/** Cabeçalho dourado de seção dentro de um card */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="font-cinzel text-lg font-bold text-[#C8A84B] mb-3 pb-2 border-b border-[#404040]">
      {children}
    </h4>
  )
}

/** Card cinza padrão */
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-[#383838] rounded-lg p-4 ${className}`}>
      {children}
    </div>
  )
}

/** Linha de item com ícone opcional */
function ItemRow({ icon, label, value, children }: {
  icon?: string; label?: string; value?: string; children?: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3 py-2 border-b border-[#404040] last:border-0">
      {icon && (
        <img src={`/icon/${icon}`} alt={label ?? ''} className="w-[36px] h-[36px] flex-shrink-0 mt-0.5"
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
      )}
      <div className="flex-1 min-w-0">
        {children ?? (
          <>
            <span className="text-white font-medium">{label}</span>
            {value && <span className="text-[#B0B0B0] ml-2">{value}</span>}
          </>
        )}
      </div>
    </div>
  )
}

// ─── Rates Tab ───────────────────────────────────────────────────────────────

function RatesTab() {
  const [ratesTab, setRatesTab] = useState<'normal' | 'vip'>('normal')
  const normal = [
    { icon: 'etc_recall_exp_scroll-1.png', label: 'EXP / SP', value: 'x15' },
    { icon: 'etc_adena_i00-1.png', label: 'Adena', value: 'x3' },
    { icon: 'skill4270_3-1.png', label: 'Drop', value: 'x3' },
    { icon: 'skill254-1.png', label: 'Spoil', value: 'x3' },
    { icon: 'skillraid_0.png', label: 'RB Drop', value: 'x2' },
    { icon: 'etc_broken_crystal_blue_i00-1.png', label: 'Seal Stones', value: 'x3' },
  ]
  const vip = [
    { icon: 'etc_recall_exp_scroll-1.png', label: 'EXP / SP', value: 'x20' },
    { icon: 'etc_adena_i00-1.png', label: 'Adena', value: 'x5' },
    { icon: 'skill4270_3-1.png', label: 'Drop', value: 'x5' },
    { icon: 'skill254-1.png', label: 'Spoil', value: 'x5' },
    { icon: 'skillraid_0.png', label: 'RB Drop', value: 'x3' },
    { icon: 'etc_broken_crystal_blue_i00-1.png', label: 'Seal Stones', value: 'x5' },
    { icon: 'skill1164.png', label: 'Hot Springs Buffs', value: '2 horas' },
  ]
  const rows = ratesTab === 'normal' ? normal : vip
  return (
    <>
      <div className="flex mb-4 border-b border-[#404040]">
        <button
          onClick={() => setRatesTab('normal')}
          className={`flex items-center gap-2 px-6 py-3 font-cinzel text-sm font-bold uppercase tracking-wider transition-all ${ratesTab === 'normal' ? 'text-[#C8A84B] border-b-2 border-[#C8A84B]' : 'text-[#B0B0B0] hover:text-white'}`}
        >
          🛡️ Rates Normais
        </button>
        <button
          onClick={() => setRatesTab('vip')}
          className={`flex items-center gap-2 px-6 py-3 font-cinzel text-sm font-bold uppercase tracking-wider transition-all ${ratesTab === 'vip' ? 'text-[#C8A84B] border-b-2 border-[#C8A84B]' : 'text-[#B0B0B0] hover:text-white'}`}
        >
          👑 Rates VIP
        </button>
      </div>
      <Card>
        {rows.map((r) => (
          <div key={r.label} className="flex items-center justify-between py-3 border-b border-[#404040] last:border-0">
            <div className="flex items-center gap-3">
              <img src={`/icon/${r.icon}`} alt={r.label} className="w-7 h-7 flex-shrink-0" />
              <span className="text-[#B0B0B0]">{r.label}</span>
            </div>
            <span className="font-cinzel font-bold text-lg text-white">{r.value}</span>
          </div>
        ))}
      </Card>
    </>
  )
}

// ─── Main Component ──────────────────────────────────────────────────────────

function InformacoesServidor() {
  const [activeSection, setActiveSection] = useState('rates')

  const sections = [
    { id: 'rates', label: 'Rates' },
    { id: 'features-changes', label: 'Novidades e Mudanças' },
    { id: 'rb-respawn', label: 'Raid e Epic Boss' },
    { id: 'quest-rates', label: 'Quest rates' },
    { id: 'soul-crystals', label: 'Soul Crystals' },
    { id: 'inspiration-books', label: 'Interface' },
    { id: 'special-npcs', label: 'Special NPCS' },
    { id: 'olympiads', label: 'Olympiads' },
    { id: 'autofarm', label: 'Autofarm' },
    { id: 'seven-signs', label: 'Seven Signs' },
    { id: 'enchant', label: 'Enchant' },
    { id: 'voice-commands', label: 'Voice Commands' },
    { id: 'balance', label: 'Class Balance' },
    { id: 'Updated-Grade-A-Armor', label: 'Updated Grade A Armor' },
    { id: 'Updated-Grade-B-Armor', label: 'Updated Grade B Armor' },
  ]

  const tabClass = (id: string) =>
    `absolute inset-4 md:inset-8 rounded-lg p-6 overflow-y-auto bg-[#2A2A2A]/40 transition-opacity duration-300 ease-in-out ${activeSection !== id ? 'opacity-0 pointer-events-none' : 'opacity-100'}`

  /** Cabeçalho de página (banner cinza escuro no topo de cada aba) */
  const PageHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
    <div className="flex items-center gap-3 mb-6 bg-[#383838] p-4 rounded-lg">
      <div>
        <h3 className="font-cinzel text-3xl font-bold text-white">{title}</h3>
        {subtitle && <p className="text-sm text-[#A0A0A0] mt-1">{subtitle}</p>}
      </div>
    </div>
  )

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
      <div className="absolute inset-0 bg-[#1A1A1A]/40 z-0" aria-hidden />
      <div className="flex-shrink-0 py-3 sm:py-4 px-3 sm:px-4 relative z-10" />
      <div className="flex flex-1 min-h-0 container mx-auto px-3 sm:px-4 overflow-hidden relative z-10">
        <div className="flex flex-col md:flex-row flex-1 min-h-0 w-full mx-auto gap-4 md:gap-6 mt-16 md:mt-20 overflow-hidden">

          {/* Sidebar */}
          <aside className="flex-shrink-0 w-full md:w-72 overflow-x-auto md:overflow-y-auto overflow-y-hidden font-cinzel">
            <div className="p-3 md:p-8 min-w-0">
              <h3 className="font-cinzel text-white font-bold text-base sm:text-lg mb-1 uppercase">Categories</h3>
              <div className="flex md:flex-col gap-1 overflow-x-auto md:overflow-x-visible pb-2 md:pb-0 -mx-1 md:mx-0 scrollbar-thin flex-nowrap md:flex-wrap">
                {sections.map((section) => (
                  <button key={section.id} onClick={() => setActiveSection(section.id)} type="button"
                    className="flex items-center gap-2 md:gap-3 px-2 md:px-3 py-1.5 md:py-1 transition-all duration-200 flex-shrink-0 md:w-full rounded md:rounded-none">
                    <span className={`flex-shrink-0 text-lg md:text-xl transition-colors duration-200 ${activeSection === section.id ? 'text-[#C8A84B]' : 'text-white/40'}`}>›</span>
                    <span className={`text-xs md:text-sm whitespace-nowrap ${activeSection === section.id ? 'text-[#C8A84B] font-bold' : 'text-[#F0F0F0]'}`}>{section.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Content area */}
          <div className="informacoes-cards flex-1 min-h-0 min-w-0 relative p-3 sm:p-4 md:p-8 rounded-lg overflow-hidden font-inter">

            {/* ── Rates ── */}
            <div className={tabClass('rates')}>
              <PageHeader title="Server Rates" />
              <RatesTab />
            </div>

            {/* ── Autofarm ── */}
            <div className={tabClass('autofarm')}>
              <PageHeader title="Autofarm" />
              <Card className="flex flex-col sm:flex-row items-start gap-4 mb-4">
                <img src="/icon/autofarm.jpeg" alt="Autofarm" className="w-full sm:w-56 h-auto rounded-lg object-cover flex-shrink-0" />
                <div className="flex flex-col gap-2">
                  <h4 className="font-cinzel text-lg font-bold text-[#C8A84B]">O Autofarm é gratuito para todos os jogadores.</h4>
                  <p className="text-[#B0B0B0] text-sm">Use o assistente de autofarm (imagem) ou o comando <code className="text-[#C8A84B]">.autofarm</code> para acessar as configurações.</p>
                </div>
              </Card>
              <Card>
                <SectionTitle>Opções disponíveis</SectionTitle>
                <div className="grid md:grid-cols-2 gap-2 pt-1">
                  {[
                    { name: 'No Limit Time', desc: 'Ativa/desativa farm sem limite de tempo.' },
                    { name: 'Farm Type', desc: 'Define o estilo de combate automático (ex: físico).' },
                    { name: 'Assist to Party Leader', desc: 'Ataca o mesmo alvo do líder da party.' },
                    { name: 'Assist Mobs', desc: 'Ataca mobs que estão atacando aliados.' },
                    { name: 'Refresh Skills by Shortcuts', desc: 'Atualiza automaticamente as skills da barra.' },
                    { name: 'ATTACK', desc: 'Skills ofensivas usadas no combate.' },
                    { name: 'CHANCE', desc: 'Skills com chance (debuff, stun, etc).' },
                    { name: 'SELF', desc: 'Buffs aplicados no próprio personagem.' },
                    { name: 'HEAL', desc: 'Skills de cura automática.' },
                    { name: 'MP Limit (%)', desc: 'Limite mínimo de MP para uso de skills.' },
                    { name: 'Use Random Skills', desc: 'Usa skills de forma aleatória.' },
                    { name: 'Search Distance', desc: 'Distância máxima para procurar mobs.' },
                    { name: 'Keep Starting Farm Location', desc: 'Mantém o personagem na área inicial.' },
                    { name: 'Respect Full', desc: 'Evita atacar mobs já ocupados por outros players.' },
                  ].map((opt) => (
                    <div key={opt.name} className="flex gap-2 bg-[#2A2A2A]/60 rounded p-2">
                      <span className="text-[#C8A84B] mt-0.5 flex-shrink-0">›</span>
                      <div className="text-sm">
                        <span className="font-bold text-white">{opt.name}</span>
                        <span className="text-[#B0B0B0]"> — {opt.desc}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* ── Novidades e Mudanças ── */}
            <div className={tabClass('features-changes')}>
              <PageHeader title="Novidades e Mudanças" />
              <div className="space-y-4">

                <Card>
                  <SectionTitle>Skills de Castelo e Residência</SectionTitle>
                  <ItemRow icon="accessory_crown_i00_0.png" label="Lord Blessing Nv.1">
                    <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">Lord Blessing Nv. 1</span> — CP/HP/MP +5%, Atq. Físico e Mágico +5%, Def. Física e Mágica +5%, Vel. de Ataque e Conjuração +3% (castelo de Giran).</p>
                  </ItemRow>
                  <ItemRow icon="accessory_crown_i00_0.png">
                    <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">Lord Blessing Nv. 2</span> — CP/HP/MP +7%, Atq. Físico e Mágico +5%, Def. Física e Mágica +5%, Vel. de Ataque e Conjuração +4% (castelo de Aden).</p>
                  </ItemRow>
                </Card>

                <Card>
                  <SectionTitle>Items</SectionTitle>
                  <ItemRow icon="etc_scroll_of_resurrection_i01-1.png">
                    <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">Blessed Scroll of Resurrection</span> — cooldown de 1 minuto.</p>
                  </ItemRow>
                  <ItemRow icon="etc_reagent_blue_i00-1.png">
                    <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">Poções de MP</span> — recuperam 1000 de mana, tempo de reutilização 5s.</p>
                  </ItemRow>
                  <ItemRow icon="accessory_ring_of_core_i00_0.png">
                    <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">Anel de Core</span> — concede bônus adicional de +1 STR.</p>
                  </ItemRow>
                  <ItemRow icon="accessory_earring_of_orfen_i00_0.png">
                    <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">Brinco de Orfen</span> — concede bônus adicional de +1 INT.</p>
                  </ItemRow>
                </Card>

                <Card>
                  <SectionTitle>Buffs</SectionTitle>
                  <div className="py-2 border-b border-[#404040]">
                    <p className="text-[#B0B0B0] text-sm mb-2">Slots de buff <span className="text-white font-medium">24+4</span> (duração dos buffs 4h, selfbuffs como no retail)</p>
                    <div className="flex items-center gap-2">
                      <img src="/icon/buff24-1-300x51.png" alt="" className="h-10" />
                      <span className="text-white text-lg">+</span>
                      <img src="/icon/Buff4-1.png" alt="" className="h-10" />
                    </div>
                  </div>
                  <div className="py-2">
                    <p className="text-[#B0B0B0] text-sm">Skill de <span className="text-white font-medium">bloqueio de buff</span> — para evitar buffs de jogadores fora do grupo.</p>
                  </div>
                </Card>

                <Card>
                  <SectionTitle>Clãs</SectionTitle>
                  {[
                    'Máximo de 1 clã por aliança.',
                    'Tamanho do clã: 27 membros.',
                    'Vagas na Academia: 20.',
                    'Penalidade de clã: 24 horas.',
                    'Skills de clã disponíveis para todos os membros.',
                  ].map((item) => (
                    <div key={item} className="flex gap-2 py-2 border-b border-[#404040] last:border-0">
                      <span className="text-[#C8A84B] flex-shrink-0">›</span>
                      <p className="text-[#B0B0B0] text-sm">{item}</p>
                    </div>
                  ))}
                </Card>

                <Card>
                  <SectionTitle>Classes / Subclass / Nobless</SectionTitle>
                  {[
                    { text: 'Primeira Classe', highlight: 'FREE' },
                    { text: 'Segunda Classe', highlight: 'FREE' },
                    { text: 'Terceira classe via Quest ou Doação.' },
                    { text: 'Subclasse via Quest. Ao obter a Pipete, você pode trocá-la pela Red Pipete de forma', highlight: 'FREE', suffix: 'na gmshop. Assim, todos podem fazer subclasse sem precisar ir ao Baium.' },
                    { text: 'Nobless via Quest. A quest de fornecimento de reagentes (para monstone shard e hellfire oil) teve as taxas aumentadas em x3.' },
                  ].map((item, i) => (
                    <div key={i} className="flex gap-2 py-2 border-b border-[#404040] last:border-0">
                      <span className="text-[#C8A84B] flex-shrink-0">›</span>
                      <p className="text-[#B0B0B0] text-sm">
                        {item.text}{' '}
                        {item.highlight && <span className="text-[#C8A84B] font-bold">{item.highlight}</span>}
                        {item.suffix && ` ${item.suffix}`}
                        {!item.suffix && !item.highlight?.includes('Quest') && (item.highlight ? '.' : '')}
                      </p>
                    </div>
                  ))}
                </Card>

                <Card>
                  <SectionTitle>Outros</SectionTitle>
                  {[
                    'Sistema de Missões (do Classic): ganhe recompensas completando missões diárias, semanais e únicas, como matar monstros, raids, jogadores no PVP, épicos, coletar itens específicos, entre outros.',
                    'Check de Presença (do Classic): receba recompensas apenas por fazer login todos os dias.',
                  ].map((item) => (
                    <div key={item} className="flex gap-2 py-2 border-b border-[#404040] last:border-0">
                      <span className="text-[#C8A84B] flex-shrink-0">›</span>
                      <p className="text-[#B0B0B0] text-sm">{item}</p>
                    </div>
                  ))}
                </Card>

              </div>
            </div>

            {/* ── RB Respawn ── */}
            <div className={tabClass('rb-respawn')}>
              <PageHeader title="Raid Boss e Epic Boss" />
              <div className="grid grid-cols-3 mb-8" style={{ gap: '20px 30px' }}>
                <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}><img src="/icon/Frame-47090.png" alt="Barakiel" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Barakiel</h4></div></div>
                <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}><img src="/icon/Frame-47089.png" alt="Anakim/Lilith" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Anakim/Lilith</h4><p className="text-sm text-white mb-1">(apenas um aparece dependendo de qual equipe vencer os Sete Signos)</p></div></div>
                <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}><img src="/icon/KetrasChiefBrakki.jpg" alt="Ketra's Chief Brakki" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Ketra's Chief Brakki</h4><p className="text-sm text-white mb-1">(dropa ls/enchants/bog/livros de buff, itens Grau A)</p></div></div>
                <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}><img src="/icon/VarkasChiefHorus.jpg" alt="Varka's Chief Horus" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Varka's Chief Horus</h4><p className="text-sm text-white mb-1">(dropa ls/enchants/bog/livros de buff, itens Grade A)</p></div></div>
                <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}><img src="/icon/Ember.jpg" alt="Ember" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Ember</h4><p className="text-sm text-white mb-1">(dropa ls/enchants/bog/livros de buff, itens Grade A)</p></div></div>
                <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ width: '279px', height: '122px' }}><img src="/icon/CherubGalaxia.jpg" alt="Cherub Galaxia" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Cherub Galaxia</h4><p className="text-sm text-white mb-1">(dropa ls/enchants/bog/livros de buff, itens Grade A)</p></div></div>
              </div>
              <div className="relative bg-[#383838] rounded-lg overflow-hidden mb-8" style={{ width: '897px', height: '122px' }}>
                <img src="/icon/Frame-47091-1.png" alt="Tyrannosaurus" style={{ width: '897px', height: '122px', objectFit: 'cover' }} />
                <div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-xl font-bold text-white">Tyrannosaurus</h4><p className="text-sm text-white">Chance de drop Top Life Stone lvl 76</p></div>
              </div>
              <div className="border-t border-[#383838] pt-6 mb-6">
                <h4 className="font-cinzel text-xl font-bold text-white mb-2">Chefes Épicos (todos os épicos mortos no lançamento)</h4>
                <p className="text-[#B0B0B0] mb-4">Área de PVP dentro e ao redor do local</p>
                <div className="grid grid-cols-3" style={{ gap: '20px 30px' }}>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47090-1.png" alt="Queen Ant" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Queen Ant (lvl 40)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47088-1.png" alt="Core" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Core (lvl 50)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47089-1.png" alt="Orfen" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Orfen (lvl 50)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47092-1.png" alt="Baium" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Baium (lvl 75)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47093-1.png" alt="Antharas" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Antharas (lvl 80)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47091-2.png" alt="Valakas" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Valakas (lvl 85)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden" style={{ height: '122px' }}><img src="/icon/Frame-47091-1-1.png" alt="Zaken" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Zaken (lvl 60)</h4></div></div>
                  <div className="relative bg-[#383838] rounded-lg overflow-hidden col-span-2" style={{ height: '122px' }}><img src="/icon/Frame-47094.png" alt="Frintezza" className="w-full h-full object-cover" /><div className="absolute inset-0 p-4 flex flex-col justify-between"><h4 className="font-cinzel text-lg font-bold text-white">Frintezza (lvl 85)</h4></div></div>
                </div>
              </div>
            </div>

            {/* ── Quest rates ── */}
            <div className={tabClass('quest-rates')}>
              <PageHeader title="Quest Rates" />
              <div className="space-y-4">
                {[
                  {
                    title: 'Quests de Recursos',
                    items: [
                      { icon: 'etc_fang_red_i00-1.png', label: 'The Zero Hour', value: 'x2' },
                      { icon: 'etc_fang_red_i00-1.png', label: 'Golden Ram Mercenary', value: 'x2' },
                    ],
                  },
                  {
                    title: 'Quests de Catacombas',
                    items: [
                      { icon: 'etc_scroll_gray_i00-1.png', label: 'Yoke of the Past', value: 'x2' },
                      { icon: 'etc_broken_crystal_blue_i00-1.png', label: 'In Search of Fragments of Dimension', value: 'x2' },
                    ],
                  },
                  {
                    title: 'Quests de Profissão / Subclasse',
                    items: [
                      { icon: 'etc_eyeball_i00-1.png', label: 'The finest Ingredients', value: 'x3' },
                      { icon: 'etc_eyeball_i00-1.png', label: '3rd class Halisha Marks drop', value: 'x3' },
                      { icon: 'etc_mithril_ore_i00-1.png', label: 'Supplier of reagents', value: 'x3' },
                    ],
                  },
                  {
                    title: 'Quests Épicas',
                    items: [
                      { icon: 'accessory_necklace_of_valakas_i00-1-1.png', label: 'Into the flames', value: 'x3' },
                      { icon: 'accessory_earring_of_antaras_i00-1.png', label: 'Audience with the land dragon', value: 'x3' },
                      { icon: 'accessory_ring_of_baium_i00-1.png', label: 'An Arrogant Search', value: 'x3', note: 'Não é necessário atacar com as mãos para fazer o blood fabric, basta matar os monstros.' },
                      { icon: 'accessory_necklace_of_frintessa_i00-1.png', label: 'Last Imperial Prince', value: 'x3' },
                    ],
                  },
                ].map((group) => (
                  <Card key={group.title}>
                    <SectionTitle>{group.title}</SectionTitle>
                    {group.items.map((item) => (
                      <div key={item.label} className="flex items-center gap-3 py-2 border-b border-[#404040] last:border-0">
                        <img src={`/icon/${item.icon}`} alt={item.label} className="w-8 h-8 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <span className="text-[#B0B0B0] text-sm">{item.label}</span>
                          {item.note && <p className="text-[#B0B0B0]/60 text-xs mt-0.5">{item.note}</p>}
                        </div>
                        <span className="font-cinzel font-bold text-white">{item.value}</span>
                      </div>
                    ))}
                  </Card>
                ))}
              </div>
            </div>

            {/* ── Soul Crystals ── */}
            <div className={tabClass('soul-crystals')}>
              <PageHeader title="Soul Crystals" subtitle="Qualquer outro método não listado aqui funciona como no retail" />
              <Card>
                <SectionTitle>Evoluir cristais para nível 11 e 12</SectionTitle>
                {[
                  'Todos os épicos podem evoluir cristais para todo o grupo (Queen Ant, Core, Orfen, Zaken, Baium, Antharas, Valakas, Frintezza).',
                  'Chefes na zona de PVP: Master Anays, High Priest Van Halter.',
                  'Anakim/Lilith, Uruka.',
                  'É possível evoluir cristais no Rift, mas apenas 1 grupo pode enfrentar Anakazel por vez (se outro grupo já estiver com o chefe, é necessário aguardar).',
                  'Também é possível evoluir cristais na Ilha Primeva matando tiranossauros, com 10% de chance para quem conjurou o cristal e deu o último golpe.',
                ].map((item) => (
                  <div key={item} className="flex gap-2 py-2 border-b border-[#404040] last:border-0">
                    <span className="text-[#C8A84B] flex-shrink-0">›</span>
                    <p className="text-[#B0B0B0] text-sm">{item}</p>
                  </div>
                ))}
              </Card>
            </div>

            {/* ── Interface ── */}
            <div className={tabClass('inspiration-books')}>
              <PageHeader title="Interface" />
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { img: 'interface_1.png', title: 'Barra de Status', desc: 'Exibe CP, HP e MP do personagem em tempo real, com o nível e nome visíveis na interface principal.' },
                  { img: 'interface_2.png', title: 'Barra de Skills', desc: 'Barra de skills com até 22 slots visíveis, exibindo todas as habilidades disponíveis do personagem.' },
                  { img: 'interface_3.png', title: 'Barra de Ações', desc: 'Barra de atalhos rápidos para itens e ações, com suporte a múltiplas páginas de configuração.' },
                  { img: 'interface_4.png', title: 'Login Salvo', desc: 'Sistema de contas salvas com opção de Auto Save, facilitando o acesso rápido ao servidor.' },
                  { img: 'interface_5.png', title: 'Tela de Enchant (Arma)', desc: 'Interface visual para encantamento de armas, mostrando o item a ser encantado e o scroll utilizado.' },
                  { img: 'interface_6.png', title: 'Tela de Enchant (Armadura)', desc: 'Interface de encantamento para armaduras e acessórios, com o mesmo sistema visual moderno.' },
                  { img: 'interface_7.png', title: 'Paper Doll', desc: 'Tela de equipamentos do personagem exibindo todos os slots disponíveis para armas, armaduras e acessórios.' },
                  { img: 'interface_8.png', title: 'Augment', desc: 'Interface do NPC de Augmentation, onde é possível adicionar atributos especiais às armas do personagem.' },
                  { img: 'interface_9.png', title: 'Actions', desc: 'Menu de ações com categorias Basic, Party, Token Action e Social, facilitando o acesso a emotes e comandos.' },
                  { img: 'interface_10.png', title: 'AutoSet Bar', desc: 'Barra de AutoSet para configuração rápida de equipamentos por perfil, com toggle para ativar e desativar.' },
                ].map((item) => (
                  <Card key={item.img} className="!p-0 overflow-hidden flex flex-col">
                    <div className="h-44 bg-[#1A1A1A] flex items-center justify-center">
                      <img src={`/img/interface/${item.img}`} alt={item.title} className="max-h-full max-w-full object-contain" />
                    </div>
                    <div className="p-3 border-t border-[#404040]">
                      <h4 className="font-cinzel font-bold text-[#C8A84B] text-sm mb-1">{item.title}</h4>
                      <p className="text-[#B0B0B0] text-xs">{item.desc}</p>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* ── Special NPCS ── */}
            <div className={tabClass('special-npcs')}>
              <PageHeader title="Special NPC" subtitle="Um único NPC: Eregion" />
              <Card>
                <SectionTitle>Eregion — encontrado em todas as cidades</SectionTitle>
                <div className="flex gap-6 flex-col sm:flex-row pt-2">
                  <div className="flex-shrink-0">
                    <img src="/icon/Rectangle-12.png" alt="Eregion" className="max-w-[180px] h-auto object-contain rounded-lg" />
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: 'Loja', desc: 'Armaduras, joias e armas até os graus D, C e B. Itens diversos e muito mais!' },
                      { label: 'Loja de Eventos', desc: 'Adquira itens valiosos como enchants, livros de gigantes, life stones, cristais de alma... Ganhe medalhas de evento participando dos eventos do servidor.' },
                      { label: 'Serviços', desc: 'Eregion oferece diversos serviços como armazém, armazém de clã, informações do servidor e muito mais...' },
                    ].map((s) => (
                      <div key={s.label} className="flex gap-2">
                        <span className="text-[#C8A84B] flex-shrink-0 mt-0.5">›</span>
                        <p className="text-[#B0B0B0] text-sm"><span className="text-white font-medium">{s.label}:</span> {s.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </div>

            {/* ── Olympiads ── */}
            <div className={tabClass('olympiads')}>
              <PageHeader title="Olympiads" subtitle="Ciclo: 7 dias" />
              <Card>
                <SectionTitle>Informações</SectionTitle>
                {[
                  { label: 'Período', value: 'Segunda, Quarta e Sábado' },
                  { label: 'Missão Diária', value: 'Recompensa por participar de 10 combates (vitória ou derrota)' },
                  { label: 'Armas de Herói', value: 'Os atributos foram ajustados para torná-las mais úteis e viáveis no jogo.' },
                  { label: 'Limite de Enchant na Olly', value: '+8' },
                ].map((item) => (
                  <div key={item.label} className="flex flex-col sm:flex-row gap-1 sm:gap-4 py-3 border-b border-[#404040] last:border-0">
                    <span className="text-[#C8A84B] font-cinzel font-bold text-sm flex-shrink-0 sm:w-52">{item.label}</span>
                    <span className="text-[#B0B0B0] text-sm">{item.value}</span>
                  </div>
                ))}
              </Card>
            </div>

            {/* ── Seven Signs ── */}
            <div className={tabClass('seven-signs')}>
              <PageHeader title="Seven Signs" />
              <div className="space-y-4">
                {[
                  { label: 'Quest Period', value: 'Monday 18:00 – Friday 18:00', note: 'You can register to join catacombs and necropolis and farm Seal Stones.' },
                  { label: 'Reward Period', value: 'Friday 18:00 – Monday 18:00', note: 'You can use mammon NPCs and exchange seal stones for AA.' },
                  { label: 'Dawn or Dusk NPCs', value: '', note: 'To be able to join catacombs and necropolis you need to register in the Dawn or Dusk NPCs from Monday to Friday.' },
                  { label: 'Mammon NPCs', value: '', note: 'In Giran Town — all players will be able to use it regardless of the 7s results from Friday to Monday.' },
                ].map((item) => (
                  <Card key={item.label}>
                    <h4 className="font-cinzel font-bold text-[#C8A84B] text-base mb-2">{item.label}</h4>
                    {item.value && <p className="text-white font-medium text-sm mb-1">{item.value}</p>}
                    <p className="text-[#B0B0B0] text-sm">{item.note}</p>
                  </Card>
                ))}
              </div>
            </div>

            {/* ── Enchant ── */}
            <div className={tabClass('enchant')}>
              <PageHeader title="Enchant" />
              <div className="space-y-4">
                {[
                  {
                    icon: 'weapon_sword_of_ipos_i00.png',
                    title: 'Arma Físico + Mago',
                    rates: [
                      { level: '+1', pct: '100%', color: 'text-green-400' },
                      { level: '+2', pct: '100%', color: 'text-green-400' },
                      { level: '+3', pct: '100%', color: 'text-green-400' },
                      { level: '+4', pct: '60%', color: 'text-yellow-400' },
                      { level: '+5', pct: '52%', color: 'text-yellow-400' },
                      { level: '+6', pct: '45%', color: 'text-yellow-400' },
                      { level: '+7', pct: '40%', color: 'text-orange-400' },
                      { level: '+8', pct: '33%', color: 'text-orange-400' },
                      { level: '+9', pct: '28%', color: 'text-orange-400' },
                      { level: '+10', pct: '22%', color: 'text-red-400' },
                      { level: '+11', pct: '18%', color: 'text-red-400' },
                      { level: '+12', pct: '14%', color: 'text-red-400' },
                    ],
                  },
                  {
                    icon: 'armor_t77_ul_i00.png',
                    title: 'Armaduras (corpo inteiro)',
                    rates: [
                      { level: '+1', pct: '100%', color: 'text-green-400' },
                      { level: '+2', pct: '100%', color: 'text-green-400' },
                      { level: '+3', pct: '100%', color: 'text-green-400' },
                      { level: '+4', pct: '100%', color: 'text-green-400' },
                      { level: '+5', pct: '66.6%', color: 'text-yellow-400' },
                      { level: '+6', pct: '33.3%', color: 'text-yellow-400' },
                      { level: '+7', pct: '25%', color: 'text-orange-400' },
                      { level: '+8', pct: '20%', color: 'text-orange-400' },
                      { level: '+9', pct: '16.6%', color: 'text-red-400' },
                      { level: '+10', pct: '14.2%', color: 'text-red-400' },
                    ],
                  },
                  {
                    icon: 'armor_t79_u_i00-1.png',
                    icon2: 'Accessory_tateossian_necklace_i00-1.png',
                    title: 'Armaduras e Acessórios',
                    rates: [
                      { level: '+1', pct: '100%', color: 'text-green-400' },
                      { level: '+2', pct: '100%', color: 'text-green-400' },
                      { level: '+3', pct: '100%', color: 'text-green-400' },
                      { level: '+4', pct: '66.6%', color: 'text-yellow-400' },
                      { level: '+5', pct: '33.3%', color: 'text-yellow-400' },
                      { level: '+6', pct: '25%', color: 'text-orange-400' },
                      { level: '+7', pct: '20%', color: 'text-orange-400' },
                      { level: '+8', pct: '16.6%', color: 'text-red-400' },
                      { level: '+9', pct: '14.2%', color: 'text-red-400' },
                      { level: '+10', pct: '12.5%', color: 'text-red-400' },
                    ],
                  },
                ].map((group) => (
                  <Card key={group.title}>
                    <div className="flex items-center gap-3 mb-3 pb-2 border-b border-[#404040]">
                      <img src={`/icon/${group.icon}`} alt="" className="w-8 h-8 flex-shrink-0" />
                      {group.icon2 && <img src={`/icon/${group.icon2}`} alt="" className="w-8 h-8 flex-shrink-0" />}
                      <h4 className="font-cinzel font-bold text-[#C8A84B]">{group.title}</h4>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                      {group.rates.map((r) => (
                        <div key={r.level} className="bg-[#2A2A2A]/60 rounded p-2 text-center">
                          <p className="font-cinzel font-bold text-white text-sm">{r.level}</p>
                          <p className={`font-bold text-sm ${r.color}`}>{r.pct}</p>
                        </div>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* ── Voice Commands ── */}
            <div className={tabClass('voice-commands')}>
              <PageHeader title="Voice Commands" />
              <Card>
                <SectionTitle>Comandos disponíveis</SectionTitle>
                {[
                  { cmd: 'alt+click', desc: 'Para remover buffs.' },
                  { cmd: '.acp', desc: 'Menu de poções automáticas.' },
                  { cmd: '.menu', desc: 'Abre o menu de comandos rápidos. Use este comando para acessar diversas funcionalidades, configurações e atalhos disponíveis para o seu personagem.' },
                  { cmd: '.autofarm', desc: 'Ativa ou desativa o sistema de Auto Farm. Permite que seu personagem cace monstros automaticamente utilizando as skills e ataques configurados.' },
                  { cmd: '.repair', desc: 'Corrige problemas relacionados ao personagem. Use se seu personagem ficar preso, com bug ou apresentar algum comportamento anormal.' },
                ].map((item) => (
                  <div key={item.cmd} className="flex flex-col sm:flex-row gap-2 sm:gap-6 py-3 border-b border-[#404040] last:border-0">
                    <code className="text-[#C8A84B] font-mono text-sm font-bold flex-shrink-0 sm:w-36">{item.cmd}</code>
                    <p className="text-[#B0B0B0] text-sm">{item.desc}</p>
                  </div>
                ))}
              </Card>
            </div>

            {/* ── Class Balance ── */}
            <div className={tabClass('balance')}>
              <PageHeader title="Class Balance" />
              <ClassBalance />
            </div>

            {/* ── Updated Grade A Armor ── */}
            <div className={tabClass('Updated-Grade-A-Armor')}>
              <PageHeader title="Sets Grade A — Upgrade" />
              <div className="space-y-3">
                {[
                  { code: 'Tallum Leather Armor', name: 'Tallum Leather Set', icon: 'armor_t78_ul_i00.png', attrs: 'MEN +3, WIT -3', desc: 'Max MP +222, MP Recovery Speed +16%, Poison/Bleeding Resistance +80%, Skill MP Consumption -15%, Skill Cooldown Time -7%' },
                  { code: 'Armor of Nightmare', name: 'Nightmare Heavy Set', icon: 'armor_t80_ul_i00.png', attrs: 'CON +2, DEX -2', desc: 'Magic Defense +5%, Sleep/Hold Resistance +50%, Fire/Water/Wind/Earth Resistance +7%\nCom Escudo: Retorna 5% do dano físico corpo a corpo recebido ao inimigo' },
                  { code: 'Leather Armor of Nightmare', name: 'Leather Set of Nightmare', icon: 'armor_t81_l_i00.png', attrs: 'CON -1, DEX +1', desc: 'Magic Defense +8%, Converte 3% do dano físico corpo a corpo causado em HP, Sleep/Hold Resistance +70%, Fire/Water/Wind/Earth Resistance +7%' },
                  { code: 'Nightmare Robe', name: 'Nightmare Robe Set', icon: 'armor_t80_u_i00.png', attrs: 'INT +3, MEN -3', desc: 'Magic Attack +17%, Magic Critical Attack Chance +50%, MP Recovery Speed +15%, Skill Cooldown Time -7%, Sleep/Hold Resistance +70%' },
                  { code: 'Dark Crystal Breastplate', name: 'Dark Crystal Heavy Set', icon: 'armor_t77_u_i00.png', attrs: 'STR -2, CON +2', desc: 'HP +450, Healing Efficiency +15%, HP Recovery Speed +20%, Paralysis Resistance +50%\nCom Escudo: Poder de bloqueio do escudo +35%' },
                  { code: 'Dark Crystal Leather Armor', name: 'Dark Crystal Leather Set', icon: 'armor_t78_ul_i00.png', attrs: 'STR +1, CON -1', desc: 'Attack Speed +5%, Physical Attack +5%, Evasion +4, Paralysis Resistance +50%' },
                  { code: 'Dark Crystal Robe', name: 'Dark Crystal Robe Set', icon: 'armor_t76_ul_i00.png', attrs: 'WIT +2, MEN -2', desc: 'Physical Defense +8%, Casting Speed +15%, Speed +7, Leve redução no dano de cancelamento mágico, Paralysis Probability -50%' },
                  { code: 'Majestic Plate Armor', name: 'Majestic Heavy Set', icon: 'armor_t83_ul_i00.png', attrs: 'STR +2, CON -2', desc: 'Physical Attack +7%, Accuracy +4, Stun Resistance +50%' },
                  { code: 'Majestic Leather Armor', name: 'Majestic Leather Set', icon: 'armor_t84_ul_i00.png', attrs: 'DEX +2, CON -2', desc: 'Max MP +300, Physical Attack with Bow +10%, Bow Range +25 units, Stun Resistance +50%, Weight Limit +5759' },
                  { code: 'Majestic Robe', name: 'Majestic Robe Set', icon: 'armor_t85_ul_i00.png', attrs: 'INT -1, MEN +1', desc: 'Max MP +240, Casting Speed +15%, MP Recovery Speed +14.7%, Skill Cooldown Time -5%, Stun Resistance +50%' },
                ].map((item) => (
                  <Card key={item.code} className="flex gap-4">
                    <img src={`/icon/${item.icon}`} alt={item.code} className="w-10 h-10 flex-shrink-0 mt-1 rounded"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
                        <span className="font-cinzel font-bold text-[#C8A84B]">{item.name}</span>
                        <code className="text-[#B0B0B0]/60 font-mono text-xs">{item.code}</code>
                      </div>
                      <p className="text-white text-sm font-medium mb-0.5">{item.attrs}</p>
                      {item.desc.split('\n').map((line, i) => (
                        <p key={i} className="text-[#B0B0B0] text-sm">{line}</p>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* ── Updated Grade B Armor ── */}
            <div className={tabClass('Updated-Grade-B-Armor')}>
              <PageHeader title="Sets Grade B — Upgrade" />
              <div className="space-y-3">
                {[
                  { code: 'Avadon Breastplate', name: 'Avadon Heavy', icon: 'armor_t66_u_i00.png', attrs: '', desc: 'Magic Defense +10%, Healing Efficiency +15%, Fire/Water/Wind/Earth Defense +7%\nCom escudo: Defesa do escudo +24%' },
                  { code: 'Avadon Leather Armor', name: 'Avadon Leather', icon: 'armor_t67_ul_i00.png', attrs: 'DEX +1, CON -1', desc: 'Magic Defense +10%, Fire/Water/Wind/Earth Defense +5%, Weight Limit +6826' },
                  { code: 'Avadon Robe', name: 'Avadon Robe', icon: 'armor_t59_ul_i00.png', attrs: '', desc: 'Physical Defense +5%, Magic Attack Speed +15%, Mental Attack Resistance +30%' },
                  { code: "Zubei's Breastplate", name: "Zubei's Heavy", icon: 'armor_t64_u_i00.png', attrs: 'STR +2, CON -1, DEX -1', desc: 'Max HP +352, Attack Speed +6%, Skill Cooldown Time -5%\nCom escudo: Defesa do escudo +24%' },
                  { code: "Zubei's Leather Shirt", name: "Zubei's Leather", icon: 'armor_t65_u_i00.png', attrs: '', desc: 'Evasion +5, Speed +4, Magic Defense +10%, Mental Attack Resistance +20%' },
                  { code: 'Tunic of Zubei', name: "Zubei's Magic", icon: 'armor_t56_u_i00.png', attrs: 'INT +2, MEN -2', desc: 'Magic Attack +15%, Critical Magic Attack Chance +75%, Skill Cooldown Time -5%\n+50% de chance de aplicar efeitos de Sleep/Root e mentais' },
                  { code: 'Blue Wolf Breastplate', name: 'Blue Wolf Heavy', icon: 'armor_t68_u_i00.png', attrs: 'STR +3, CON -1, DEX -2', desc: 'Speed +7, HP Recovery Speed +12%' },
                  { code: 'Blue Wolf Leather Armor', name: 'Blue Wolf Leather', icon: 'armor_t69_ul_i00.png', attrs: 'MEN +3, INT -3', desc: 'Physical and Magic Defense +7.5%, Magic Attack Speed +15%, Skill MP Consumption -10%' },
                  { code: 'Blue Wolf Tunic', name: 'Blue Wolf Robe', icon: 'armor_t70_u_i00.png', attrs: 'INT -2, MEN -1, WIT +3', desc: 'Max MP +356, Physical and Magic Defense +8.6%, MP Recovery Speed +9.26%' },
                  { code: 'Doom Plate Armor', name: 'Doom Heavy', icon: 'armor_t71_ul_i00.png', attrs: 'STR -3, CON +3', desc: 'Max HP +370, Physical and Magic Defense +3%, Lung Capacity +200, Weight Limit +6826\nCom escudo: Defesa do escudo +24%' },
                  { code: 'Leather Armor of Doom', name: 'Doom Leather', icon: 'armor_t72_ul_i00.png', attrs: 'STR -1, CON -2, DEX +3', desc: 'Attack Speed +6%, Critical Attack Chance +47' },
                  { code: 'Tunic of Doom', name: 'Doom Magic', icon: 'armor_t73_u_i00.png', attrs: 'INT -3, MEN +1, WIT +2', desc: 'Speed +7, Magic Attack Speed +10%, Skill Cooldown Time -7%' },
                ].map((item) => (
                  <Card key={item.code} className="flex gap-4">
                    <img src={`/icon/${item.icon}`} alt={item.code} className="w-10 h-10 flex-shrink-0 mt-1 rounded"
                      onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }} />
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5 mb-1">
                        <span className="font-cinzel font-bold text-[#C8A84B]">{item.name}</span>
                        <code className="text-[#B0B0B0]/60 font-mono text-xs">{item.code}</code>
                      </div>
                      {item.attrs && <p className="text-white text-sm font-medium mb-0.5">{item.attrs}</p>}
                      {item.desc.split('\n').map((line, i) => (
                        <p key={i} className="text-[#B0B0B0] text-sm">{line}</p>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}

export default InformacoesServidor
