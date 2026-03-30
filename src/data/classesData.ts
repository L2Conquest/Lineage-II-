export interface ClassData {
  race: string;
  classID: number;
  className: string;
}

export const classesData: ClassData[] = [
  { race: "H", classID: 0, className: "Fighter" },
  { race: "H", classID: 1, className: "Warrior" },
  { race: "H", classID: 2, className: "Gladiator" },
  { race: "H", classID: 88, className: "Duelist" },
  { race: "H", classID: 3, className: "Warlord" },
  { race: "H", classID: 89, className: "Dreadnought" },
  { race: "H", classID: 4, className: "Knight" },
  { race: "H", classID: 5, className: "Paladin" },
  { race: "H", classID: 90, className: "PhoenixKnight" },
  { race: "H", classID: 6, className: "DarkAvenger" },
  { race: "H", classID: 91, className: "HellKnight" },
  { race: "H", classID: 7, className: "Rogue" },
  { race: "H", classID: 8, className: "TreasureHunter" },
  { race: "H", classID: 93, className: "Adventurer" },
  { race: "H", classID: 9, className: "Hawkeye" },
  { race: "H", classID: 92, className: "Sagittarius" },
  { race: "H", classID: 10, className: "Mage" },
  { race: "H", classID: 11, className: "Wizard" },
  { race: "H", classID: 12, className: "Sorceror" },
  { race: "H", classID: 94, className: "Archmage" },
  { race: "H", classID: 13, className: "Necromancer" },
  { race: "H", classID: 95, className: "Soultaker" },
  { race: "H", classID: 14, className: "Warlock" },
  { race: "H", classID: 96, className: "ArcanaLord" },
  { race: "H", classID: 15, className: "Cleric" },
  { race: "H", classID: 16, className: "Bishop" },
  { race: "H", classID: 97, className: "Cardinal" },
  { race: "H", classID: 17, className: "Prophet" },
  { race: "H", classID: 98, className: "Hierophant" },
  { race: "E", classID: 18, className: "Fighter" },
  { race: "E", classID: 19, className: "Knight" },
  { race: "E", classID: 20, className: "TempleKnight" },
  { race: "E", classID: 99, className: "EvaTemplar" },
  { race: "E", classID: 21, className: "SwordSinger" },
  { race: "E", classID: 100, className: "SwordMuse" },
  { race: "E", classID: 22, className: "Scout" },
  { race: "E", classID: 23, className: "PlainsWalker" },
  { race: "E", classID: 101, className: "WindRider" },
  { race: "E", classID: 24, className: "SilverRanger" },
  { race: "E", classID: 102, className: "MoonlightSentinel" },
  { race: "E", classID: 25, className: "Mage" },
  { race: "E", classID: 26, className: "Wizard" },
  { race: "E", classID: 27, className: "SpellSinger" },
  { race: "E", classID: 103, className: "MysticMuse" },
  { race: "E", classID: 28, className: "ElementalSummoner" },
  { race: "E", classID: 104, className: "ElementalMaster" },
  { race: "E", classID: 29, className: "Oracle" },
  { race: "E", classID: 30, className: "Elder" },
  { race: "E", classID: 105, className: "EvaSaint" },
  { race: "DE", classID: 31, className: "Fighter" },
  { race: "DE", classID: 32, className: "PaulusKnight" },
  { race: "DE", classID: 33, className: "ShillienKnight" },
  { race: "DE", classID: 106, className: "ShillienTemplar" },
  { race: "DE", classID: 34, className: "BladeDancer" },
  { race: "DE", classID: 107, className: "SpectralDancer" },
  { race: "DE", classID: 35, className: "Assassin" },
  { race: "DE", classID: 36, className: "AbyssWalker" },
  { race: "DE", classID: 108, className: "GhostHunter" },
  { race: "DE", classID: 37, className: "PhantomRanger" },
  { race: "DE", classID: 109, className: "GhostSentinel" },
  { race: "DE", classID: 38, className: "Mage" },
  { race: "DE", classID: 39, className: "DarkWizard" },
  { race: "DE", classID: 40, className: "Spellhowler" },
  { race: "DE", classID: 110, className: "StormScreamer" },
  { race: "DE", classID: 41, className: "PhantomSummoner" },
  { race: "DE", classID: 111, className: "SpectralMaster" },
  { race: "DE", classID: 42, className: "ShillienOracle" },
  { race: "DE", classID: 43, className: "ShillienElder" },
  { race: "DE", classID: 112, className: "ShillienSaint" },
  { race: "O", classID: 44, className: "Fighter" },
  { race: "O", classID: 45, className: "Raider" },
  { race: "O", classID: 46, className: "Destroyer" },
  { race: "O", classID: 113, className: "Titan" },
  { race: "O", classID: 47, className: "Monk" },
  { race: "O", classID: 48, className: "Tyrant" },
  { race: "O", classID: 114, className: "GrandKhauatari" },
  { race: "O", classID: 49, className: "Mage" },
  { race: "O", classID: 50, className: "Shaman" },
  { race: "O", classID: 51, className: "Overlord" },
  { race: "O", classID: 115, className: "Dominator" },
  { race: "O", classID: 52, className: "Warcryer" },
  { race: "O", classID: 116, className: "Doomcryer" },
  { race: "D", classID: 53, className: "Fighter" },
  { race: "D", classID: 54, className: "Scavenger" },
  { race: "D", classID: 55, className: "BountyHunter" },
  { race: "D", classID: 117, className: "FortuneSeeker" },
  { race: "D", classID: 56, className: "Artisan" },
  { race: "D", classID: 57, className: "Warsmith" },
  { race: "D", classID: 118, className: "Maestro" },
];

export const raceNames: { [key: string]: string } = {
  "H": "Human",
  "E": "Elven",
  "DE": "Dark Elven",
  "O": "Orc",
  "D": "Dwarven"
};

// Helper function to get full class name
export const getFullClassName = (race: string, className: string): string => {
  return `${raceNames[race] || race} ${className}`;
};

// Helper function to find class by ID
export const getClassById = (classID: number): ClassData | undefined => {
  return classesData.find(cls => cls.classID === classID);
};

