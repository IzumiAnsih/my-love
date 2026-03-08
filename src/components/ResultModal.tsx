"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart, Mic2, Share2, Volume2 } from 'lucide-react';
import { Character } from '@/app/lib/characters';
import Image from 'next/image';
import { Button } from './ui/button';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
}

export const ResultModal = ({ isOpen, onClose, character }: ResultModalProps) => {
  const [isChiming, setIsChiming] = useState(false);
  const isLegendary = character.rarity === 5;
  const isRare = character.rarity === 4;

  useEffect(() => {
    if (isOpen) {
      setIsChiming(true);
      const timer = setTimeout(() => setIsChiming(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const getRarityGlow = () => {
    if (isLegendary) return 'shadow-[0_0_100px_rgba(255,0,0,0.4)]';
    if (isRare) return 'shadow-[0_0_80px_rgba(0,102,255,0.2)]';
    return 'shadow-[0_0_60px_rgba(255,255,255,0.1)]';
  };

  const getRarityGradient = () => {
    if (isLegendary) return 'from-primary/30 via-primary/5 to-transparent';
    if (isRare) return 'from-blue-500/30 via-blue-500/5 to-transparent';
    return 'from-white/10 via-white/5 to-transparent';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[210] flex items-center justify-center p-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.8, opacity: 0, rotate: 5 }}
            className="relative w-full h-full max-w-lg flex flex-col p-4 items-center justify-center"
          >
            {/* Card Content */}
            <div className={`glass-card relative w-full aspect-[9/16] rounded-[3rem] overflow-hidden flex flex-col ${getRarityGlow()} border-t border-white/10 group`}>
              {(isLegendary || isRare) && <div className="shiny-overlay" />}
              
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-b ${getRarityGradient()}`} />
              
              {/* Hero Image */}
              <div className="relative flex-1 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "circOut" }}
                  className="h-full w-full"
                >
                  <Image
                    src={character.imageUrl}
                    alt={character.name}
                    fill
                    className="object-cover object-top filter contrast-125 saturate-150"
                    priority
                    data-ai-hint="anime devil girl"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                
                {/* Voice Icon Reveal */}
                <motion.div 
                  initial={{ x: 100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="absolute top-8 left-8 z-30 flex items-center gap-2 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10"
                >
                  <Mic2 className={`w-4 h-4 ${isChiming ? 'animate-bounce' : ''} text-primary`} />
                  <span className="text-[10px] text-white/80 font-bold tracking-widest uppercase">VOICE TALENT</span>
                </motion.div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-8 right-8 z-30 w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Character Details */}
              <div className="relative p-8 pb-12 space-y-6 flex flex-col bg-black/60 backdrop-blur-md">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="flex justify-center gap-2 mb-4">
                    {Array.from({ length: character.rarity }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                      >
                        <Heart className={`w-6 h-6 fill-current ${
                          isLegendary ? 'text-primary' : isRare ? 'text-blue-500' : 'text-white/40'
                        }`} />
                      </motion.div>
                    ))}
                  </div>
                  <h2 className="text-3xl font-headline text-white leading-tight tracking-wide uppercase font-black">
                    {character.name}
                  </h2>
                  <p className="mt-2 text-primary font-body text-[10px] tracking-[0.4em] uppercase font-bold">
                    {character.theme} SOUL
                  </p>
                </motion.div>

                {/* Message Box */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 relative overflow-hidden group/box"
                >
                  <div className="absolute top-0 left-0 p-3 opacity-20">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-sm font-body italic text-white/90 leading-relaxed text-center font-medium">
                    "{character.voiceLine}"
                  </p>
                  <div className="absolute bottom-0 right-0 p-3 opacity-20">
                    <Volume2 className={`w-6 h-6 ${isChiming ? 'text-primary' : 'text-white'}`} />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Bottom Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="mt-8 flex gap-4 w-full px-4"
            >
              <Button 
                variant="outline"
                className="flex-1 rounded-3xl border-white/10 bg-white/5 text-white hover:bg-white/10 h-16"
              >
                <Share2 size={20} className="mr-2" /> SHARE
              </Button>
              <Button 
                onClick={onClose}
                className="flex-[2] rounded-3xl bg-primary text-white hover:bg-primary/90 font-extrabold h-16 tracking-widest text-lg shadow-xl shadow-primary/20"
              >
                COLLECT
              </Button>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};