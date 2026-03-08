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
    id: 'legendary-rose-wife',
    name: 'The Eternal Rose - Wife',
    rarity: 5,
    voiceLine: 'To my Aynana, the bravest girl and most beautiful rose in my garden. I can’t wait for you to be my kids mother one day. Your baby boy loves you forever.',
    imageUrl: 'https://media.discordapp.net/attachments/1449835803659341848/1480268378466943006/IMG_20260308_220257_158.jpg?ex=69af0edb&is=69adbd5b&hm=afed724a1c822761e4fb497c7e7de7ca1813379b2f2af64277c6a7cf4d0df525&=&format=webp&width=544&height=544',
    theme: 'Eternal'
  },
  {
    id: 'rare-bloom-hori',
    name: 'Hori’s Artistic Soul',
    rarity: 4,
    voiceLine: 'To Hori, your voice is as sweet as a rose in bloom. Keep shining at LittleDevilAlexander.',
    imageUrl: getPlaceholder('char-2'),
    theme: 'Blooming'
  },
  {
    id: 'common-petal-love',
    name: 'Baby’s Love',
    rarity: 3,
    voiceLine: 'A small petal of my heart for my favorite girl. I love you, baby.',
    imageUrl: getPlaceholder('char-5'),
    theme: 'Soft'
  }
];