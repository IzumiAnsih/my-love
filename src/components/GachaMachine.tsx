"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles as SparklesIcon, Star, History, Info } from 'lucide-react';
import { CHARACTERS, Character } from '@/app/lib/characters';
import { Button } from '@/components/ui/button';
import { ResultModal } from './ResultModal';
import Image from 'next/image';

export const GachaMachine = () => {
  const [isSummoning, setIsSummoning] = useState(false);
  const [result, setResult] = useState<Character | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [pullCount, setPullCount] = useState(0);
  const [summonRarity, setSummonRarity] = useState<3 | 4 | 5>(3);

  const summon = useCallback(() => {
    if (isSummoning) return;
    
    setIsSummoning(true);
    const nextPullCount = pullCount + 1;
    setPullCount(nextPullCount);

    // Determine rarity first for animation
    let selectedRarity: 3 | 4 | 5 = 3;
    const roll = Math.random() * 100;

    // Pity System: 10th pull always 5-star
    if (nextPullCount % 10 === 0) {
      selectedRarity = 5;
    } else if (roll < 7) {
      selectedRarity = 5;
    } else if (roll < 25) {
      selectedRarity = 4;
    }
    
    setSummonRarity(selectedRarity);

    // Simulate animation delay
    setTimeout(() => {
      const pool = CHARACTERS.filter(c => c.rarity === selectedRarity);
      const chosen = pool[Math.floor(Math.random() * pool.length)];
      
      setResult(chosen);
      setIsSummoning(false);
      setShowResult(true);
    }, 2500);
  }, [pullCount, isSummoning]);

  return (
    <div className="flex flex-col items-center h-full justify-between py-4">
      {/* Banner Area */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full aspect-[4/5] relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 group"
      >
        <Image 
          src="https://picsum.photos/seed/celestial-banner/800/1000" 
          alt="Celestial Banner" 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          data-ai-hint="celestial stars"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-primary text-black text-[10px] font-bold rounded-full tracking-widest uppercase">
              LEGENDARY
            </span>
            <span className="text-primary/80 text-[10px] font-bold tracking-widest uppercase">RATE UP</span>
          </div>
          <h2 className="text-4xl font-headline text-white drop-shadow-2xl">Celestial Artist</h2>
          <p className="text-white/60 text-sm font-body italic mt-2">Find your soulmate within the stars.</p>
        </div>
      </motion.div>

      {/* Pity Tracker */}
      <div className="w-full px-4 mt-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-[10px] text-primary font-bold uppercase tracking-[0.2em]">Pity Progress</span>
          <span className="text-[10px] text-white/40 uppercase tracking-widest">{10 - (pullCount % 10)} pulls until 5★</span>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                i < (pullCount % 10 === 0 && pullCount > 0 ? 10 : pullCount % 10) 
                ? 'bg-primary shadow-[0_0_12px_rgba(255,215,0,0.4)]' 
                : 'bg-white/5'
              }`} 
            />
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="w-full mt-auto pt-8 pb-6 px-4">
        <motion.div
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          <Button
            size="lg"
            disabled={isSummoning}
            onClick={summon}
            className={`w-full h-20 rounded-3xl text-xl font-headline transition-all duration-500 relative overflow-hidden group summon-button-glow ${
              isSummoning ? 'bg-secondary' : 'bg-primary hover:bg-primary/90'
            }`}
          >
            <AnimatePresence mode="wait">
              {isSummoning ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-3"
                >
                  <SparklesIcon className="w-6 h-6 text-black animate-spin" />
                  <span className="text-black font-bold tracking-widest">SUMMONING...</span>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="flex items-center gap-4"
                >
                  <Star className="fill-black text-black w-6 h-6" />
                  <span className="text-black font-extrabold tracking-[0.2em]">SUMMON</span>
                  <Star className="fill-black text-black w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Button>
        </motion.div>
      </div>

      {/* Full Screen Portal Animation */}
      <AnimatePresence>
        {isSummoning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black"
          >
            <motion.div 
              className={`absolute inset-0 transition-colors duration-1000 ${
                summonRarity === 5 ? 'portal-gradient-legendary' : 'portal-gradient-rare'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 2, 1.5], rotate: [0, 180, 360] }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
            
            <motion.div 
              className="relative z-10 flex flex-col items-center gap-12"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    rotate: [0, 360], 
                    scale: [1, 1.2, 1],
                    boxShadow: summonRarity === 5 ? ["0 0 20px #FFD700", "0 0 60px #FFD700", "0 0 20px #FFD700"] : []
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className={`w-40 h-40 rounded-full border-2 border-dashed flex items-center justify-center ${
                    summonRarity === 5 ? 'border-primary/50' : 'border-accent/30'
                  }`}
                >
                  <SparklesIcon className={`w-16 h-16 ${summonRarity === 5 ? 'text-primary' : 'text-accent'}`} />
                </motion.div>
                <div className={`absolute inset-0 blur-3xl opacity-40 rounded-full animate-pulse ${
                  summonRarity === 5 ? 'bg-primary' : 'bg-accent'
                }`} />
              </div>
              <motion.p 
                animate={{ opacity: [0.3, 1, 0.3], letterSpacing: ["0.2em", "0.5em", "0.2em"] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-white font-headline text-xl uppercase"
              >
                Manifesting Destiny
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
