import { GachaMachine } from '@/components/GachaMachine';
import { Sparkles } from '@/components/Sparkles';
import { Star } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen relative flex flex-col items-center justify-between portrait:pb-safe">
      <Sparkles />
      
      {/* Dynamic Background Elements */}
      <div className="fixed top-[-10%] right-[-10%] w-[80%] h-[60%] bg-primary/20 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[80%] h-[60%] bg-accent/10 blur-[120px] rounded-full -z-10" />

      {/* Header - Compact for Mobile */}
      <header className="w-full p-6 flex justify-between items-center relative z-20 max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <Star className="text-white fill-white w-5 h-5" />
          </div>
          <span className="text-xl font-headline tracking-tight text-white font-bold">Starfall</span>
        </div>
        <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-xs font-headline tracking-widest text-white/80">
          COLLECTION: 0/120
        </div>
      </header>

      {/* Main Gacha Simulator Core */}
      <div className="flex-1 w-full max-w-lg mx-auto flex flex-col justify-center px-4">
        <GachaMachine />
      </div>

      <footer className="w-full py-8 text-center text-white/30 font-body text-[10px] tracking-widest uppercase">
        © 2024 Starfall Summoner Studio • Handcrafted for dreamers
      </footer>
    </main>
  );
}