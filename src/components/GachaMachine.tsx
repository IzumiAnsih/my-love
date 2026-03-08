"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles as SparklesIcon, Heart, Star } from 'lucide-react';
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

    // Determine rarity first
    let selectedRarity: 3 | 4 | 5 = 3;
    const roll = Math.random() * 100;

    // Pity System: 10th pull always 5-star
    if (nextPullCount % 10 === 0) {
      selectedRarity = 5;
    } else if (roll < 10) {
      selectedRarity = 5;
    } else if (roll < 30) {
      selectedRarity = 4;
    }
    
    setSummonRarity(selectedRarity);

    // Simulation delay for shattering effect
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
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full aspect-[4/5] relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 group"
      >
        <Image 
          src="https://picsum.photos/seed/littledevilalexander/800/1000" 
          alt="Alexander's World Banner" 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.2] contrast-125"
          data-ai-hint="dark anime devil"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <div className="absolute bottom-8 left-8 right-8">
          <div className="flex items-center gap-2 mb-3">
            <span className="px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full tracking-widest uppercase shadow-lg shadow-primary/20">
              LITTLE DEVIL
            </span>
            <span className="text-white/40 text-[10px] font-bold tracking-widest uppercase">EXCLUSIVE</span>
          </div>
          <h2 className="text-4xl font-headline text-white drop-shadow-2xl">Aynana's Destiny</h2>
          <p className="text-white/40 text-xs font-body italic mt-2">Manifesting the eternal pull...</p>
        </div>
      </motion.div>

      {/* Pity Tracker */}
      <div className="w-full px-4 mt-8">
        <div className="flex justify-between items-end mb-2">
          <span className="text-[10px] text-primary font-bold uppercase tracking-[0.2em]">Pity Progress</span>
          <span className="text-[10px] text-white/20 uppercase tracking-widest">{10 - (pullCount % 10 === 0 && pullCount > 0 ? 10 : pullCount % 10)} pulls until 5★</span>
        </div>
        <div className="flex gap-1.5">
          {Array.from({ length: 10 }).map((_, i) => (
            <div 
              key={i} 
              className={`h-1 flex-1 rounded-full transition-all duration-700 ${
                i < (pullCount % 10 === 0 && pullCount > 0 ? 10 : pullCount % 10) 
                ? 'bg-primary shadow-[0_0_12px_rgba(255,0,0,0.6)]' 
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
              isSummoning ? 'bg-black border-primary/20' : 'bg-primary hover:bg-primary/90'
            }`}
          >
            <AnimatePresence mode="wait">
              {isSummoning ? (
                <motion.div 
                  key="loading"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.2 }}
                  className="flex items-center gap-3"
                >
                  <SparklesIcon className="w-6 h-6 text-white animate-pulse" />
                  <span className="text-white font-bold tracking-[0.3em]">REVEALING...</span>
                </motion.div>
              ) : (
                <motion.div 
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-4"
                >
                  <Heart className="fill-white text-white w-5 h-5" />
                  <span className="text-white font-extrabold tracking-[0.2em]">SUMMON MY DESTINY</span>
                  <Heart className="fill-white text-white w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
          </Button>
        </motion.div>
      </div>

      {/* Shattering Portal Animation */}
      <AnimatePresence>
        {isSummoning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black overflow-hidden"
          >
            <motion.div 
              className={`absolute inset-0 transition-colors duration-1000 ${
                summonRarity === 5 ? 'portal-gradient-legendary' : 'portal-gradient-rare'
              }`}
              initial={{ scale: 0, rotate: 0 }}
              animate={{ 
                scale: [0, 3, 2], 
                rotate: [0, 90, 180],
                filter: ["blur(0px)", "blur(10px)", "blur(0px)"]
              }}
              transition={{ duration: 2.5, ease: "circInOut" }}
            />
            
            {/* Shatter shards effect */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-32 h-32 bg-white/10 backdrop-blur-md"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: [0, 0.4, 0],
                  scale: [0, 2, 0],
                  x: [0, (i % 2 === 0 ? 300 : -300) * Math.random()],
                  y: [0, (i % 3 === 0 ? 300 : -300) * Math.random()],
                  rotate: [0, 360]
                }}
                transition={{ duration: 2, delay: 0.5 + (i * 0.1) }}
                style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
              />
            ))}

            <motion.div 
              className="relative z-10 flex flex-col items-center gap-8"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 360],
                  boxShadow: summonRarity === 5 ? ["0 0 40px #ff0000", "0 0 100px #ff0000", "0 0 40px #ff0000"] : ["0 0 40px #0066ff", "0 0 80px #0066ff", "0 0 40px #0066ff"]
                }}
                transition={{ repeat: Infinity, duration: 1.5 }}
                className={`w-40 h-40 rounded-full border-4 flex items-center justify-center ${
                  summonRarity === 5 ? 'border-primary' : 'border-blue-500'
                }`}
              >
                <Heart className={`w-20 h-20 fill-current ${summonRarity === 5 ? 'text-primary' : 'text-blue-500'}`} />
              </motion.div>
              <motion.p 
                animate={{ opacity: [0.5, 1, 0.5], letterSpacing: ["0.3em", "0.6em", "0.3em"] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-white font-headline text-2xl uppercase font-bold"
              >
                The Shattering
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