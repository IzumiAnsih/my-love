
import { GachaMachine } from '@/components/GachaMachine';
import { Sparkles } from '@/components/Sparkles';
import { Palette, Mic2, Star } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden pb-20 selection:bg-primary/20">
      <Sparkles />
      
      {/* Background blobs for soft aesthetic */}
      <div className="fixed top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse" />
      <div className="fixed bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/5 blur-[120px] rounded-full -z-10" />

      {/* Navigation Header */}
      <header className="p-6 md:p-8 flex justify-between items-center max-w-7xl mx-auto relative z-20">
        <div className="flex items-center gap-2 group cursor-default">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform">
            <Star className="text-white fill-white w-6 h-6" />
          </div>
          <span className="text-2xl font-headline tracking-tight text-accent">Starfall</span>
        </div>
        <nav className="hidden md:flex items-center gap-8 font-headline text-accent/60 text-sm tracking-widest">
          <a href="#" className="hover:text-primary transition-colors">GALLERY</a>
          <a href="#" className="hover:text-primary transition-colors">COLLECTION</a>
          <a href="#" className="hover:text-primary transition-colors">ABOUT</a>
        </nav>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto pt-10 md:pt-20">
        <GachaMachine />
      </div>

      {/* Footer Features */}
      <section className="max-w-7xl mx-auto px-6 mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/10">
            <Palette className="w-8 h-8 text-primary" />
          </div>
          <h4 className="text-2xl font-headline text-accent">Artist's Vision</h4>
          <p className="font-body text-muted-foreground leading-relaxed">
            Every character is a masterpiece waiting to be revealed, designed with a soft aesthetic and ethereal charm.
          </p>
        </div>
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/10">
            <Mic2 className="w-8 h-8 text-primary" />
          </div>
          <h4 className="text-2xl font-headline text-accent">Voice Talent</h4>
          <p className="font-body text-muted-foreground leading-relaxed">
            Bring your characters to life with AI-powered voice line suggestions that capture the heart of every star.
          </p>
        </div>
        <div className="space-y-4 text-center">
          <div className="w-16 h-16 bg-white shadow-lg rounded-2xl flex items-center justify-center mx-auto mb-6 border border-primary/10">
            <Star className="w-8 h-8 text-primary" />
          </div>
          <h4 className="text-2xl font-headline text-accent">Ethereal Luck</h4>
          <p className="font-body text-muted-foreground leading-relaxed">
            Experience the thrill of the pull with mesmerizing animations and legendary reveal effects.
          </p>
        </div>
      </section>

      <footer className="mt-32 border-t border-primary/10 py-12 text-center text-muted-foreground font-body">
        <p className="text-sm">© 2024 Starfall Summoner Studio. Handcrafted for dreamers.</p>
      </footer>
    </main>
  );
}
