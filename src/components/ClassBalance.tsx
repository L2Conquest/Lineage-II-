import { useState } from 'react'

const races = [
  { id: 'human-fighter', label: 'Human Fighter' },
  { id: 'human-mystic', label: 'Human Mystic' },
  { id: 'elf-fighter', label: 'Elf Fighter' },
  { id: 'elf-mystic', label: 'Elf Mystic' },
  { id: 'dark-elf-fighter', label: 'Dark Elf Fighter' },
  { id: 'dark-elf-mystic', label: 'Dark Elf Mystic' },
  { id: 'orc-fighter', label: 'Orc Fighter' },
  { id: 'orc-mystic', label: 'Orc Mystic' },
  { id: 'dwarf', label: 'Dwarf' },
  { id: 'all-classes', label: 'All Classes' },
]

type Skill = { id: number; name: string; desc: string; icon?: string }
type ClassGroup = { className: string; skills: Skill[] }
type RaceData = { [key: string]: ClassGroup[] }

const balanceData: RaceData = {
  'human-fighter': [
    {
      className: 'Gladiator / Duelist',
      skills: [
        { id: 458, name: 'Symbol of Energy', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 442, name: 'Sonic Barrier', desc: 'Cooldown fixo 10 minutos.' },
        { id: 297, name: 'Duelist Spirit', desc: 'Duração 3 minutos. Não usa slot de buff.' },
        { id: 78, name: 'War Cry', desc: 'Duração 3 minutos. Não usa slot de buff.' },
        { id: 121, name: "Battle Roar", desc: "Não usa slot de buff." },
      ],
    },
    {
      className: 'Warlord / Dreadnought',
      skills: [
        { id: 457, name: 'Symbol of Honor', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Paladin / Phoenix Knight',
      skills: [
        { id: 454, name: 'Symbol of Defense', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 18, name: 'Aura of Hate', desc: 'Cooldown fixo 5 segundos.' },
        { id: 403, name: 'Shackle', desc: 'Chance de sucesso aumentada.' },
        { id: 404, name: 'Mass Shackling', desc: 'Chance de sucesso aumentada.' },
      ],
    },
    {
      className: 'Dark Avenger / Hell Knight',
      skills: [
        { id: 70, name: 'Drain Health', desc: 'Sem cooldown. Cast 1.5s.' },
        { id: 454, name: 'Symbol of Defense', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 18, name: 'Aura of Hate', desc: 'Cooldown fixo 5 segundos.' },
        { id: 127, name: 'Hamstring', desc: 'Cast 1 segundo.' },
      ],
    },
    {
      className: 'Treasure Hunter / Adventurer',
      skills: [
        { id: 460, name: 'Symbol of Assassin', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Hawkeye / Sagittarius',
      skills: [
        { id: 459, name: 'Symbol of the Sniper', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 24, name: 'Burst Shot', desc: 'Cooldown fixo 5 segundos.' },
      ],
    },
  ],
  'human-mystic': [
    {
      className: 'Sorcerer / Archmage',
      skills: [
        { id: 1289, name: 'Inferno', desc: 'Cooldown fixo 2 minutos.' },
        { id: 1419, name: 'Volcano', desc: 'Poder aumentado. Cooldown 30 min. Requer Spell Force.' },
      ],
    },
    {
      className: 'Necromancer / Soultaker',
      skills: [
        { id: 1423, name: 'Gehenna', desc: 'Poder aumentado. Cooldown 30 min. Requer Spell Force.' },
        { id: 1064, name: 'Silence', desc: 'Duração 15 segundos.' },
        { id: 1336, name: 'Curse of Doom', desc: 'Duração 15 segundos.' },
        { id: 1170, name: 'Anchor', desc: 'Duração 10 segundos.' },
        { id: 1381, name: 'Mass Fear', desc: 'Chance aumentada. Duração 5 segundos.' },
        { id: 1298, name: 'Mass Slow', desc: 'Chance aumentada. Duração 30 segundos.' },
        { id: 1345, name: 'Mass Mage Bane', desc: 'Chance reduzida.' },
        { id: 1344, name: 'Mass Warrior Bane', desc: 'Chance reduzida.' },
        { id: 1269, name: 'Curse Disease', desc: 'Duração 60 segundos.' },
        { id: 1422, name: 'Day of Doom', desc: 'Bloqueia buffs positivos. Duração 30s.' },
      ],
    },
    {
      className: 'Prophet / Hierophant',
      skills: [
        { id: 1272, name: 'World of Fear', desc: 'Cooldown fixo 15 segundos.' },
      ],
    },
  ],
  'elf-fighter': [
    {
      className: 'Temple Knight / Eva\'s Templar',
      skills: [
        { id: 454, name: 'Symbol of Defense', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 18, name: 'Aura of Hate', desc: 'Cooldown fixo 5 segundos.' },
        { id: 351, name: 'Magical Mirror', desc: 'Chance aumentada.' },
      ],
    },
    {
      className: 'Swordsinger / Sword Muse',
      skills: [
        { id: 455, name: 'Symbol of Noise', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Plainswalker / Wind Rider',
      skills: [
        { id: 460, name: 'Symbol of Assassin', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Silver Ranger / Moonlight Sentinel',
      skills: [
        { id: 459, name: 'Symbol of the Sniper', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 413, name: 'Rapid Fire', desc: 'Não reduz mais distância do alvo.' },
        { id: 24, name: 'Burst Shot', desc: 'Cooldown fixo 5 segundos.' },
      ],
    },
  ],
  'elf-mystic': [
    {
      className: 'Spellsinger / Mystic Muse',
      skills: [
        { id: 1290, name: 'Blizzard', desc: 'Cooldown fixo 2 minutos.' },
        { id: 1421, name: 'Raging Waves', desc: 'Poder aumentado. Cooldown 30 min. Requer Spell Force.' },
      ],
    },
  ],
  'dark-elf-fighter': [
    {
      className: 'Shillien Knight / Shillien Templar',
      skills: [
        { id: 70, name: 'Drain Health', desc: 'Sem cooldown. Cast 1.5s.' },
        { id: 18, name: 'Aura of Hate', desc: 'Cooldown fixo 5 segundos.' },
        { id: 279, name: 'Lightning Strike', desc: 'Cooldown 15s. Duração 7s.' },
        { id: 454, name: 'Symbol of Defense', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Bladedancer / Spectral Dancer',
      skills: [
        { id: 70, name: 'Drain Health', desc: 'Sem cooldown. Cast 1.5s.' },
        { id: 455, name: 'Symbol of Noise', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Abyss Walker / Ghost Hunter',
      skills: [
        { id: 70, name: 'Drain Health', desc: 'Sem cooldown. Cast 1.5s.' },
        { id: 460, name: 'Symbol of Assassin', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Phantom Ranger / Ghost Sentinel',
      skills: [
        { id: 70, name: 'Drain Health', desc: 'Sem cooldown. Cast 1.5s.' },
        { id: 414, name: 'Dead Eye', desc: 'Atk speed reduzido em 10%.' },
        { id: 459, name: 'Symbol of the Sniper', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
  ],
  'dark-elf-mystic': [
    {
      className: 'Spellhowler / Storm Screamer',
      skills: [
        { id: 1291, name: 'Demon Wind', desc: 'Cooldown fixo 2 minutos.' },
        { id: 1420, name: 'Cyclone', desc: 'Poder aumentado. Cooldown 30 min. Requer Spell Force.' },
      ],
    },
  ],
  'orc-fighter': [
    {
      className: 'Tyrant / Grand Khavatari',
      skills: [
        { id: 458, name: 'Symbol of Energy', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 443, name: 'Force Barrier', desc: 'Cooldown depende do atk speed.' },
      ],
    },
    {
      className: 'Destroyer / Titan',
      skills: [
        { id: 456, name: 'Symbol of Resistance', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
        { id: 121, name: "Battle Roar", desc: "Não usa slot de buff." },
      ],
    },
  ],
  'orc-mystic': [
    {
      className: 'Overlord / Dominator',
      skills: [
        { id: 1246, name: 'Seal of Silence', desc: 'Duração 30 segundos.' },
        { id: 1248, name: 'Seal of Suspension', desc: 'Duração 90 segundos.' },
        { id: 1099, name: 'Seal of Slow', desc: 'Duração 30 segundos.' },
        { id: 1247, name: 'Seal of Scourge', desc: 'Duração 30 segundos.' },
        { id: 1416, name: "Pa'agrio's Fist", desc: 'Cooldown 10 segundos. Não ocupa slot de buff' },
        { id: 1367, name: 'Seal of Disease', desc: 'Duração 90 segundos.' },
        { id: 1427, name: 'Flames of Invincibility', desc: 'Cancelado ao usar skill. Cast 3s.' },
        { id: 1417, name: "Pa'agrio's Heart", desc: "Não ocupa slot de buff.", icon: 'heart_of_paagrio.png' },
      ],
    },
  ],
  'dwarf': [
    {
      className: 'Bounty Hunter / Fortune Seeker',
      skills: [
        { id: 456, name: 'Symbol of Resistance', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
    {
      className: 'Warsmith / Maestro',
      skills: [
        { id: 457, name: 'Symbol of Honor', desc: 'Cooldown fixo 45 min. Requer 1 Battle Force.' },
      ],
    },
  ],
  'all-classes': [
    {
      className: 'Todas as Classes',
      skills: [
        { id: 150, name: 'Weight Limit', desc: 'Limite de peso aumentado em x5.', icon: 'skill150-1.png' },
        { id: 1056, name: 'Cancel', desc: 'Remove os buffs por 10 segundos, após isso os buffs retornam.', icon: 'skill1056-1.png' },
        { id: 455, name: 'Songs & Dances', desc: 'Retornam após 60 segundos quando canceladas pelo Symbol of Noise.', icon: 'skill455.png' },
        { id: 1398, name: 'Mana Burn / Mana Storm', desc: 'Não causam mais crítico mágico. Cooldown fixo fora da Olimpíada.', icon: 'skill1398_0.png' },
        { id: 3123, name: 'Wild Magic (passiva)', desc: 'Item Skill: +100% → +50%.', icon: 'skill3123_0.png' },
        { id: 1323, name: 'Nobless Blessing', desc: 'Não ocupa slot de buff. Conjuração rápida para fighters.', icon: 'skill1323_0.png' },
        { id: 1217, name: 'Poções de Cura', desc: 'Poçoes de cura e poções não ocupam slot de buff.', icon: 'etc_reagent_blue_i00-1.png' },
        { id: 4313, name: 'Daggers', desc: 'Só poderão usar Armaduras Light (não se aplica na Olimpíada).', icon: 'skill4313_0.png' },
      ],
    },
  ],
}

function SkillCard({ skill }: { skill: Skill }) {
  const iconSrc = skill.icon ? `/icon/${skill.icon}` : `/icon/skill${skill.id}.png`
  return (
    <div className="flex items-start gap-3 py-3 border-b border-[#404040] last:border-0">
      <img
        src={iconSrc}
        alt={skill.name}
        className="w-[41px] h-[41px] flex-shrink-0 mt-0.5"
        onError={(e) => { (e.target as HTMLImageElement).style.display = 'none' }}
      />
      <div className="flex-1 min-w-0">
        <p className="font-medium text-white">{skill.name}</p>
        <p className="text-[#B0B0B0] text-sm">{skill.desc}</p>
      </div>
    </div>
  )
}

export default function ClassBalance() {
  const [activeRace, setActiveRace] = useState('human-fighter')

  return (
    <div>
      {/* Race Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {races.map((race) => (
          <button
            key={race.id}
            onClick={() => setActiveRace(race.id)}
            type="button"
            className={`px-3 py-1 rounded text-[11px] font-cinzel font-bold transition-all duration-200 ${
              activeRace === race.id
                ? 'bg-[#C8A84B] text-white'
                : 'bg-[#383838] text-[#B0B0B0] hover:bg-[#404040] hover:text-white'
            }`}
          >
            {race.label}
          </button>
        ))}
      </div>

      {/* Classes and Skills */}
      <div className="space-y-6">
        {(balanceData[activeRace] || []).map((group) => (
          <div key={group.className} className="bg-[#383838] rounded-lg p-4">
            <h4 className="font-cinzel text-lg font-bold text-[#C8A84B] mb-3 pb-2 border-b border-[#404040]">
              {group.className}
            </h4>
            <div>
              {group.skills.map((skill) => (
                <SkillCard key={`${group.className}-${skill.id}`} skill={skill} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
