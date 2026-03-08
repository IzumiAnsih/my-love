
export type Character = {
  id: string;
  name: string;
  rarity: 3 | 4 | 5;
  voiceLine: string;
  imageUrl: string;
  theme: string;
};

export const CHARACTERS: Character[] = [
  {
    id: '1',
    name: 'Astraea, the Star-Weaver',
    rarity: 5,
    voiceLine: 'The constellations guide my hand, and now they lead me to you.',
    imageUrl: 'https://picsum.photos/seed/starweaver/600/800',
    theme: 'Celestial'
  },
  {
    id: '2',
    name: 'Seraphina of the Silver Moon',
    rarity: 5,
    voiceLine: 'May the lunar glow illuminate the path we walk together.',
    imageUrl: 'https://picsum.photos/seed/moonpriestess/600/800',
    theme: 'Lunar'
  },
  {
    id: '3',
    name: 'Caelum, the Skybound',
    rarity: 4,
    voiceLine: 'I follow the winds wherever they blow. Care to join the journey?',
    imageUrl: 'https://picsum.photos/seed/skybound/600/800',
    theme: 'Aero'
  },
  {
    id: '4',
    name: 'Lyra, the Melodic',
    rarity: 4,
    voiceLine: 'Every soul has a song. Let me play yours for the world to hear.',
    imageUrl: 'https://picsum.photos/seed/melodic/600/800',
    theme: 'Musical'
  },
  {
    id: '5',
    name: 'Vesper, the Twilight Blade',
    rarity: 4,
    voiceLine: 'The shadows are not to be feared, but mastered.',
    imageUrl: 'https://picsum.photos/seed/twilight/600/800',
    theme: 'Twilight'
  },
  {
    id: '6',
    name: 'Aspiring Bard',
    rarity: 3,
    voiceLine: 'I hope my tunes bring a smile to your face today!',
    imageUrl: 'https://picsum.photos/seed/bard/600/800',
    theme: 'Artisan'
  },
  {
    id: '7',
    name: 'Wandering Poet',
    rarity: 3,
    voiceLine: 'A verse for your thoughts, traveller?',
    imageUrl: 'https://picsum.photos/seed/poet/600/800',
    theme: 'Artisan'
  },
  {
    id: '8',
    name: 'Novice Artist',
    rarity: 3,
    voiceLine: 'One day, my canvas will capture the beauty of the stars.',
    imageUrl: 'https://picsum.photos/seed/artist/600/800',
    theme: 'Artisan'
  }
];
