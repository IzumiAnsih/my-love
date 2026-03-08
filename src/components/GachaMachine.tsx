"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Heart, Sparkles as SparklesIcon } from 'lucide-react';
import { CHARACTERS, Character, VOICE_LINES } from '@/app/lib/characters';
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

    let selectedRarity: 3 | 4 | 5 = 3;
    const roll = Math.random() * 100;

    // Pity system: 10th pull is guaranteed 5-star
    if (nextPullCount % 10 === 0) {
      selectedRarity = 5;
    } else if (roll < 10) {
      selectedRarity = 5;
    } else if (roll < 30) {
      selectedRarity = 4;
    }
    
    setSummonRarity(selectedRarity);

    setTimeout(() => {
      const pool = CHARACTERS.filter(c => c.rarity === selectedRarity);
      // If rarity pool is empty, fallback to any character
      const character = pool.length > 0 
        ? pool[Math.floor(Math.random() * pool.length)]
        : CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
      
      // Randomly pick a message from the provided rarity pool
      const lines = VOICE_LINES[selectedRarity as keyof typeof VOICE_LINES];
      const randomLine = lines[Math.floor(Math.random() * lines.length)];
      
      setResult({ 
        ...character, 
        voiceLine: randomLine,
        rarity: selectedRarity // Ensure rarity matches the roll
      });
      setIsSummoning(false);
      setShowResult(true);
    }, 2800);
  }, [pullCount, isSummoning]);

  return (
    <div className="flex flex-col items-center h-full justify-between py-4">
      {/* Banner Area */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full aspect-[4/5] relative rounded-[3rem] overflow-hidden shadow-2xl border border-primary/20 group"
      >
        <Image 
          src="https://media.discordapp.net/attachments/1449835803659341848/1480268378466943006/IMG_20260308_220257_158.jpg?ex=69af0edb&is=69adbd5b&hm=afed724a1c822761e4fb497c7e7de7ca1813379b2f2af64277c6a7cf4d0df525&=&format=webp&width=544&height=544" 
          alt="Ayana Banner" 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        <div className="absolute bottom-10 left-8 right-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-4 py-1 bg-primary text-white text-[9px] font-black rounded-full tracking-[0.3em] uppercase shadow-lg shadow-primary/40">
              ROSE BLOOM
            </span>
            <span className="text-white/60 text-[9px] font-bold tracking-widest uppercase">LIMITED EDITION</span>
          </div>
          <h2 className="text-4xl font-headline text-white drop-shadow-2xl font-black">Ayana</h2>
          <p className="text-primary/60 text-[10px] font-body italic mt-2 font-medium">Picking the eternal flower...</p>
        </div>
      </motion.div>

      {/* Pity Tracker */}
      <div className="w-full px-6 mt-10">
        <div className="flex justify-between items-end mb-3">
          <span className="text-[9px] text-primary font-black uppercase tracking-[0.3em]">Destiny Progress</span>
          <span className="text-[9px] text-white/30 uppercase tracking-[0.2em] font-bold">
            {10 - (pullCount % 10 === 0 && pullCount > 0 ? 10 : pullCount % 10)} petals until Gold Rose
          </span>
        </div>
        <div className="flex gap-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 flex-1 rounded-full transition-all duration-700 ${
                i < (pullCount % 10 === 0 && pullCount > 0 ? 10 : pullCount % 10) 
                ? 'bg-primary shadow-[0_0_15px_rgba(255,0,0,0.8)]' 
                : 'bg-white/5'
              }`} 
            />
          ))}
        </div>
      </div>

      {/* Action Button */}
      <div className="w-full mt-auto pt-10 pb-8 px-6">
        <motion.div whileTap={{ scale: 0.94 }} className="relative">
          <Button
            size="lg"
            disabled={isSummoning}
            onClick={summon}
            className={`w-full h-22 rounded-[2.5rem] text-xl font-headline transition-all duration-700 relative overflow-hidden group summon-button-rose border-2 ${
              isSummoning ? 'bg-black border-primary/40' : 'bg-primary hover:bg-primary/90 border-transparent'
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
                  <SparklesIcon className="w-5 h-5 text-white animate-spin" />
                  <span className="text-white font-black tracking-[0.4em]">BLOOMING...</span>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-4"
                >
                  <Flower2 className="text-white w-6 h-6 animate-pulse" />
                  <span className="text-white font-black tracking-[0.3em]">PICK A ROSE</span>
                  <Flower2 className="text-white w-6 h-6 animate-pulse" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Button>
        </motion.div>
      </div>

      {/* Rose Bloom Animation */}
      <AnimatePresence>
        {isSummoning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black overflow-hidden"
          >
            <motion.div 
              className={`absolute w-[150vmax] h-[150vmax] rounded-full ${
                summonRarity === 5 ? 'bg-amber-400' : 'bg-primary'
              } blur-[100px] opacity-30`}
              initial={{ scale: 0 }}
              animate={{ scale: [0, 1.5, 1] }}
              transition={{ duration: 2.5, ease: "circOut" }}
            />
            
            <motion.div 
              className="relative z-10 flex flex-col items-center gap-10"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <div className="relative">
                <motion.div
                  animate={{ 
                    scale: [1, 1.3, 1],
                    rotate: [0, 45, -45, 0],
                  }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className={`w-48 h-48 rounded-full border-4 flex items-center justify-center ${
                    summonRarity === 5 ? 'border-amber-400 shadow-[0_0_80px_#fbbf24]' : 'border-primary shadow-[0_0_80px_#dc2626]'
                  }`}
                >
                  <Flower2 className={`w-24 h-24 ${summonRarity === 5 ? 'text-amber-400' : 'text-primary'}`} />
                </motion.div>
                
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className={`absolute inset-0 flex items-center justify-center ${summonRarity === 5 ? 'text-amber-300' : 'text-primary/60'}`}
                    initial={{ scale: 0, x: 0, y: 0 }}
                    animate={{ 
                      scale: [0, 1, 0],
                      x: Math.cos(i * 45 * Math.PI / 180) * 200,
                      y: Math.sin(i * 45 * Math.PI / 180) * 200,
                      rotate: 360
                    }}
                    transition={{ duration: 1.5, delay: 0.5 + (i * 0.1), repeat: Infinity }}
                  >
                    <Heart size={32} fill="currentColor" />
                  </motion.div>
                ))}
              </div>
              
              <motion.p 
                animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1.05, 0.95] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-white font-headline text-3xl uppercase font-black tracking-[0.5em]"
              >
                {summonRarity === 5 ? 'Legendary Bloom' : 'Rare Bloom'}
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
