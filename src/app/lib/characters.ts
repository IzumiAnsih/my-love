
import placeholderData from '@/lib/placeholder-images.json';

export type Character = {
  id: string;
  name: string;
  rarity: 3 | 4 | 5;
  voiceLine: string;
  imageUrl: string;
  theme: string;
};

const getPlaceholder = (id: string) => 
  placeholderData.placeholderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/default/600/800';

export const CHARACTERS: Character[] = [
  {
    id: 'legendary-wife',
    name: 'The Eternal Queen of Alexander’s World',
    rarity: 5,
    voiceLine: 'To my Wife and Wifu, the most talented voice artist and creator. You are the bravest girl I know, Aynana. I can’t wait for you to be my kids mother one day. I love you forever.',
    imageUrl: getPlaceholder('legendary-queen'),
    theme: 'Eternity'
  },
  {
    id: 'rare-inspiration',
    name: 'Hori’s Greatest Inspiration',
    rarity: 4,
    voiceLine: 'To Hori, the voice that makes my world bright. Your talent at LittleDevilAlexander is unmatched. I’m so proud to be your baby boy.',
    imageUrl: getPlaceholder('char-2'),
    theme: 'Inspiration'
  },
  {
    id: 'common-hug',
    name: 'Baby’s Daily Hug',
    rarity: 3,
    voiceLine: 'A small gift for my favorite girl. This card is valid for one long hug from your baby boy.',
    imageUrl: getPlaceholder('char-5'),
    theme: 'Daily'
  }
];
