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
    id: 'legendary-wife',
    name: 'The Eternal Queen of Alexander’s World',
    rarity: 5,
    voiceLine: 'To my Wife and Wifu, the most talented voice artist and creator. You are the bravest girl I know, Aynana. I can’t wait for you to be my kids mother one day. I love you forever.',
    imageUrl: 'https://picsum.photos/seed/little-devil-queen/600/800',
    theme: 'Eternity'
  },
  {
    id: 'rare-inspiration',
    name: 'Hori’s Greatest Inspiration',
    rarity: 4,
    voiceLine: 'To Hori, the voice that makes my world bright. Your talent at LittleDevilAlexander is unmatched. I’m so proud to be your baby boy.',
    imageUrl: 'https://picsum.photos/seed/alexander-blue/600/800',
    theme: 'Inspiration'
  },
  {
    id: 'common-hug',
    name: 'Baby’s Daily Hug',
    rarity: 3,
    voiceLine: 'A small gift for my favorite girl. This card is valid for one long hug from your baby boy.',
    imageUrl: 'https://picsum.photos/seed/daily-hug/600/800',
    theme: 'Daily'
  }
];