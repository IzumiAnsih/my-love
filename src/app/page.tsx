
import { GachaMachine } from '@/components/GachaMachine';
import { Sparkles } from '@/components/Sparkles';
import { Heart } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import placeholderData from '@/lib/placeholder-images.json';

export default function Home() {
  const profilePic = placeholderData.placeholderImages.find(img => img.id === 'aynana-profile');

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-between portrait:pb-safe">
      <Sparkles />
      
      {/* Dynamic Background Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[80%] h-[60%] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[80%] h-[60%] bg-black blur-[120px] rounded-full -z-10" />

      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center relative z-20 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <Avatar className="w-10 h-10 border-2 border-primary/50 shadow-lg shadow-primary/20">
            <AvatarImage 
              src={profilePic?.imageUrl} 
              alt="Aynana Profile" 
              data-ai-hint={profilePic?.imageHint}
            />
            <AvatarFallback className="bg-primary/20 text-white">LD</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-lg font-headline tracking-tight text-white font-bold leading-none">Little Devil</span>
            <span className="text-[9px] text-white/40 tracking-[0.2em] uppercase mt-1">@AynanaOfficial</span>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 text-[10px] font-headline tracking-widest text-white/60">
          DESTINY: 0/100
        </div>
      </header>

      {/* Main Gacha Simulator Core */}
      <div className="flex-1 w-full max-w-lg mx-auto flex flex-col justify-center px-4">
        <GachaMachine />
      </div>

      <footer className="w-full py-8 text-center text-white/20 font-body text-[10px] tracking-widest uppercase">
        Developed with love for the star of @LittleDevilAlexander
      </footer>
    </main>
  );
}
