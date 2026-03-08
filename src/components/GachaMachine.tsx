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

    // Simulate animation delay
    setTimeout(() => {
      let selectedRarity: 3 | 4 | 5 = 3;
      const roll = Math.random() * 100;

      // Pity System: 10th pull always 5-star
      if (nextPullCount % 10 === 0) {
        selectedRarity = 5;
      } else if (roll < 5) {
        selectedRarity = 5;
      } else if (roll < 20) {
        selectedRarity = 4;
      }

      setSummonRarity(selectedRarity);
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
        className="w-full aspect-[4/5] relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 group"
      >
        <Image 
          src="https://picsum.photos/seed/gacha-banner/800/1000" 
          alt="Limited Banner" 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110"
          data-ai-hint="fantasy anime"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
        <div className="absolute bottom-6 left-6 right-6">
          <span className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full mb-2 tracking-widest uppercase">
            Limited Time
          </span>
          <h2 className="text-3xl font-headline text-white drop-shadow-lg">Whispers of the Void</h2>
          <p className="text-white/70 text-sm font-body italic mt-1">Rates Up: Astraea, the Star-Weaver</p>
        </div>
      </motion.div>

      {/* Stats / Info */}
      <div className="w-full flex justify-between px-2 mt-6">
        <div className="flex flex-col">
          <span className="text-[10px] text-white/40 uppercase tracking-widest mb-1">Pity Progress</span>
          <div className="flex gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 w-6 rounded-full transition-all ${
                  i < (pullCount % 10 === 0 && pullCount > 0 ? 10 : pullCount % 10) 
                  ? 'bg-primary shadow-[0_0_8px_rgba(168,85,247,0.5)]' 
                  : 'bg-white/10'
                }`} 
              />
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded-full bg-white/5 text-white/60 hover:text-white transition-colors">
            <History size={18} />
          </button>
          <button className="p-2 rounded-full bg-white/5 text-white/60 hover:text-white transition-colors">
            <Info size={18} />
          </button>
        </div>
      </div>

      {/* Action Button - Large and thumb-reachable */}
      <div className="w-full mt-auto pt-8 pb-4">
        <motion.div
          whileTap={{ scale: 0.95 }}
          className="relative"
        >
          <Button
            size="lg"
            disabled={isSummoning}
            onClick={summon}
            className={`w-full h-20 rounded-2xl text-xl font-headline transition-all duration-300 relative overflow-hidden group ${
              isSummoning ? 'bg-secondary' : 'bg-primary hover:bg-primary/90 shadow-[0_20px_40px_-10px_hsl(var(--primary)/0.4)]'
            }`}
          >
            <AnimatePresence>
              {isSummoning ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3 animate-pulse"
                >
                  <SparklesIcon className="w-6 h-6 text-white" />
                  SUMMONING...
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-4"
                >
                  <Star className="fill-white" />
                  SUMMON (1)
                  <Star className="fill-white" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          </Button>
        </motion.div>
      </div>

      {/* Full Screen Portal Animation Overlay */}
      <AnimatePresence>
        {isSummoning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black"
          >
            {/* Swirling Portal Effect */}
            <motion.div 
              className={`absolute inset-0 transition-colors duration-1000 ${
                summonRarity === 5 ? 'portal-gradient-legendary' : 'portal-gradient-rare'
              }`}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1.2], rotate: 360 }}
              transition={{ duration: 2, ease: "easeOut" }}
            />
            
            <motion.div 
              className="relative z-10 flex flex-col items-center gap-8"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <div className="relative">
                <motion.div
                  animate={{ rotate: [0, 360], scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                  className="w-32 h-32 rounded-full border-4 border-dashed border-white/20 flex items-center justify-center"
                >
                  <SparklesIcon className={`w-12 h-12 ${summonRarity === 5 ? 'text-yellow-400' : 'text-primary'}`} />
                </motion.div>
                <div className="absolute inset-0 blur-2xl opacity-50 bg-white rounded-full animate-pulse" />
              </div>
              <motion.p 
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className="text-white font-headline tracking-[0.3em] text-lg uppercase"
              >
                Connecting with the Stars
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