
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
    id: 'legendary-1',
    name: 'The Eternal Queen',
    rarity: 5,
    voiceLine: 'To my Wife and Wifu, you are the bravest girl I know. I can’t wait for you to be my kids mother one day.',
    imageUrl: 'https://picsum.photos/seed/queen/600/800',
    theme: 'Celestial'
  },
  {
    id: 'legendary-2',
    name: 'Aynana’s Light',
    rarity: 5,
    voiceLine: 'My Aynana, my soulmate. You are my greatest pull in life.',
    imageUrl: 'https://picsum.photos/seed/soulmate/600/800',
    theme: 'Eternal'
  },
  {
    id: 'rare-1',
    name: 'Hori’s Muse',
    rarity: 4,
    voiceLine: 'To Hori, the most talented voice artist in the world.',
    imageUrl: 'https://picsum.photos/seed/voiceartist/600/800',
    theme: 'Artistic'
  },
  {
    id: 'rare-2',
    name: 'Baby Boy’s Protector',
    rarity: 4,
    voiceLine: 'Even a brave girl needs a hug from her baby boy.',
    imageUrl: 'https://picsum.photos/seed/protector/600/800',
    theme: 'Shield'
  },
  {
    id: 'common-1',
    name: 'Sweet Baby',
    rarity: 3,
    voiceLine: 'A daily reminder that I love you, baby.',
    imageUrl: 'https://picsum.photos/seed/heart/600/800',
    theme: 'Heart'
  }
];
