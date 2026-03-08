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

export const VOICE_LINES = {
  5: [
    "To my Wifu, my Aynana, and the future mother of my kids: You are the greatest pull I’ve ever made in this life. Happy Women’s Day!",
    "You’re not just a brave girl, you’re the strongest person I know. I’m so proud to be your baby boy today and forever.",
    "Happy Women’s Day to the queen of my heart and the star of @LittleDevilAlexander. My life is a masterpiece because you’re in it.",
    "To my Wife: You are my SSR (Super Secret Rare). I’d spend every primogem and every second of my life just to see you smile.",
    "I see the future when I look at you, Aynana. I can't wait to build a home and a family with the bravest woman I know.",
    "You are the 'Limited Edition' soul I was lucky enough to find. Happy Women's Day to my forever Wifu."
  ],
  4: [
    "To Hori: Your voice is the most beautiful art I’ve ever heard. Keep creating, my talented girl!",
    "Happy Women’s Day to the most creative mind on YouTube. LittleDevilAlexander wouldn’t be magic without your soul.",
    "Even a brave girl deserves to be pampered. Your baby boy is here to make sure you feel like a goddess today.",
    "To my favorite voice artist: You give life to characters, but you gave a whole new meaning to my life. I love you, Hori.",
    "Roses are red, violets are blue, but no Gacha character is as beautiful as you. Happy Women's Day, baby!",
    "You are the muse behind every line of code I write. Thank you for inspiring me every day, Aynana.",
    "To the woman who manages to be both a 'Little Devil' and my guardian angel—Happy Women's Day!"
  ],
  3: [
    "A red rose for my favorite girl. I love you more than words can say, baby.",
    "Happy Women's Day! This card is valid for one infinite hug from your baby boy.",
    "To my Wifu: You make every day feel like a celebration. I’m so lucky you’re mine.",
    "Just a reminder that you are the bravest, smartest, and most beautiful girl in the world.",
    "Sending a digital rose to my favorite creator. You’re doing amazing, Aynana!",
    "Happy Women's Day! I hope your day is as bright as your smile and as sweet as your voice.",
    "You’re my #1 subscriber and my #1 person. I love you, Hori!"
  ]
};

export const CHARACTERS: Character[] = [
  {
    id: 'legendary-rose-wife',
    name: 'The Eternal Rose - Wife',
    rarity: 5,
    voiceLine: '', // Will be filled randomly during summon
    imageUrl: 'https://media.discordapp.net/attachments/1449835803659341848/1480268378466943006/IMG_20260308_220257_158.jpg?ex=69af0edb&is=69adbd5b&hm=afed724a1c822761e4fb497c7e7de7ca1813379b2f2af64277c6a7cf4d0df525&=&format=webp&width=544&height=544',
    theme: 'Eternal'
  },
  {
    id: 'rare-bloom-hori',
    name: 'Hori’s Artistic Soul',
    rarity: 4,
    voiceLine: '', // Will be filled randomly during summon
    imageUrl: getPlaceholder('char-2'),
    theme: 'Blooming'
  },
  {
    id: 'common-petal-love',
    name: 'Baby’s Love',
    rarity: 3,
    voiceLine: '', // Will be filled randomly during summon
    imageUrl: getPlaceholder('char-5'),
    theme: 'Soft'
  }
];
