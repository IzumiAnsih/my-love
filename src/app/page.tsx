import { GachaMachine } from '@/components/GachaMachine';
import { RosePetals } from '@/components/RosePetals';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import placeholderData from '@/lib/placeholder-images.json';

export default function Home() {
  const profilePic = placeholderData.placeholderImages.find(img => img.id === 'aynana-profile');

  return (
    <main className="min-h-screen relative flex flex-col items-center justify-between portrait:pb-safe">
      <RosePetals />
      
      {/* Dynamic Background Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[80%] h-[60%] bg-primary/15 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[80%] h-[60%] bg-black blur-[120px] rounded-full -z-10" />

      {/* Header */}
      <header className="w-full p-6 flex justify-between items-center relative z-20 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/40 blur-md rounded-full animate-pulse" />
            <Avatar className="w-12 h-12 border-2 border-primary/50 shadow-lg relative z-10">
              <AvatarImage 
                src={profilePic?.imageUrl} 
                alt="Aynana Profile" 
                data-ai-hint={profilePic?.imageHint}
              />
              <AvatarFallback className="bg-primary/20 text-white">LD</AvatarFallback>
            </Avatar>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-headline tracking-tight text-white font-bold leading-none">Ayana My baby boy</span>
            <span className="text-[9px] text-primary/60 tracking-[0.2em] uppercase mt-1 font-bold">@LittleDevilAlexander</span>
          </div>
        </div>
        <div className="px-4 py-1.5 rounded-full bg-primary/10 backdrop-blur-md border border-primary/20 text-[9px] font-headline tracking-widest text-primary font-bold shadow-inner">
          BLOOM: 0/100
        </div>
      </header>

      {/* Main Gacha Simulator Core */}
      <div className="flex-1 w-full max-w-lg mx-auto flex flex-col justify-center px-4 relative z-10">
        <GachaMachine />
      </div>

      <footer className="w-full py-8 text-center text-primary/30 font-body text-[9px] tracking-[0.3em] uppercase font-bold relative z-10">
        Picking a rose for @LittleDevilAlexander
      </footer>
    </main>
  );
}
