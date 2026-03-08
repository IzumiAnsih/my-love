
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles as SparklesIcon, Star, Wand2 } from 'lucide-react';
import { CHARACTERS, Character } from '@/app/lib/characters';
import { Button } from '@/components/ui/button';
import { ResultModal } from './ResultModal';
import { VoiceLineTool } from './VoiceLineTool';

export const GachaMachine = () => {
  const [isSummoning, setIsSummoning] = useState(false);
  const [result, setResult] = useState<Character | null>(null);
  const [showResult, setShowResult] = useState(false);

  const summon = () => {
    setIsSummoning(true);
    
    // Simulate animation delay
    setTimeout(() => {
      const roll = Math.random() * 100;
      let selectedRarity: 3 | 4 | 5 = 3;

      if (roll < 5) selectedRarity = 5;
      else if (roll < 20) selectedRarity = 4;

      const pool = CHARACTERS.filter(c => c.rarity === selectedRarity);
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      
      setResult(chosen);
      setIsSummoning(false);
      setShowResult(true);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] relative z-10 space-y-12">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4 max-w-2xl px-4"
      >
        <h1 className="text-5xl md:text-7xl font-headline text-accent drop-shadow-sm">
          Starfall Summoner
        </h1>
        <p className="text-xl text-muted-foreground font-body italic">
          Draw from the cosmic well of creativity...
        </p>
      </motion.div>

      <div className="relative group">
        <AnimatePresence>
          {isSummoning && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 z-50 flex items-center justify-center rounded-full overflow-hidden"
            >
              <motion.div 
                className="w-full h-full gacha-shutter flex items-center justify-center"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="flex space-x-2">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                  >
                    <SparklesIcon className="w-16 h-16 text-white" />
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.div
          animate={isSummoning ? { scale: 1.1, rotate: [0, -2, 2, 0] } : {}}
          transition={{ repeat: isSummoning ? Infinity : 0, duration: 0.2 }}
        >
          <Button
            size="lg"
            disabled={isSummoning}
            onClick={summon}
            className="h-24 w-64 rounded-full text-2xl font-headline bg-primary hover:bg-primary/90 text-white shadow-xl shadow-primary/20 transition-all border-4 border-white/50 animate-glow-pulse group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            <span className="flex items-center gap-3">
              <Star className="fill-white" />
              SUMMON
              <Star className="fill-white" />
            </span>
          </Button>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl px-4 mt-8">
        <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 border border-primary/20 shadow-lg flex flex-col items-center text-center">
          <Wand2 className="w-10 h-10 text-primary mb-4" />
          <h3 className="text-xl font-headline text-accent mb-2">Summoning Rates</h3>
          <ul className="text-sm space-y-1 text-muted-foreground font-body">
            <li className="flex justify-between w-full gap-8"><span>5★ Legendary</span> <span className="font-bold text-primary">5.0%</span></li>
            <li className="flex justify-between w-full gap-8"><span>4★ Rare</span> <span className="font-bold text-primary">15.0%</span></li>
            <li className="flex justify-between w-full gap-8"><span>3★ Common</span> <span className="font-bold text-primary">80.0%</span></li>
          </ul>
        </div>
        
        <VoiceLineTool />
      </div>

      {result && (
        <ResultModal 
          isOpen={showResult} 
          onClose={() => setShowResult(false)} 
          character={result} 
        />
      )}
    </div>
  );
};
