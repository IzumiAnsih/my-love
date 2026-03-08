"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Star, Share2, Download } from 'lucide-react';
import { Character } from '@/app/lib/characters';
import Image from 'next/image';
import { Button } from './ui/button';

interface ResultModalProps {
  isOpen: boolean;
  onClose: () => void;
  character: Character;
}

export const ResultModal = ({ isOpen, onClose, character }: ResultModalProps) => {
  const isLegendary = character.rarity === 5;
  const isRare = character.rarity === 4;

  const getRarityColor = () => {
    if (isLegendary) return 'from-yellow-400 via-yellow-200 to-yellow-600';
    if (isRare) return 'from-purple-400 via-purple-200 to-purple-600';
    return 'from-blue-400 via-blue-200 to-blue-600';
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-0">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-2xl"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 100 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 100 }}
            className="relative w-full h-full max-w-lg flex flex-col p-6 items-center justify-center"
          >
            {/* Card Content */}
            <div className={`glass-card relative w-full aspect-[9/16] rounded-[2.5rem] overflow-hidden flex flex-col shadow-[0_0_100px_rgba(0,0,0,0.5)] border-t border-white/20`}>
              {/* Background Glow based on rarity */}
              <div className={`absolute inset-0 opacity-20 bg-gradient-to-b ${getRarityColor()}`} />
              
              {/* Hero Image */}
              <div className="relative flex-1 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.2, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full w-full"
                >
                  <Image
                    src={character.imageUrl}
                    alt={character.name}
                    fill
                    className="object-cover object-top"
                    priority
                    data-ai-hint="anime gacha character"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                
                {/* Close Button Inside Card for Mobile Feel */}
                <button
                  onClick={onClose}
                  className="absolute top-6 right-6 z-20 w-10 h-10 rounded-full bg-black/30 backdrop-blur-md border border-white/10 flex items-center justify-center text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Character Details */}
              <div className="relative p-8 pb-10 space-y-6 flex flex-col">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-center"
                >
                  <div className="flex justify-center gap-1 mb-3">
                    {Array.from({ length: character.rarity }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                      >
                        <Star className={`w-5 h-5 fill-current ${
                          isLegendary ? 'text-yellow-400' : isRare ? 'text-purple-400' : 'text-blue-400'
                        }`} />
                      </motion.div>
                    ))}
                  </div>
                  <h2 className="text-3xl font-headline text-white leading-tight uppercase tracking-wide">
                    {character.name}
                  </h2>
                  <div className="mt-1 flex items-center justify-center gap-2">
                    <span className="w-10 h-[1px] bg-white/20" />
                    <p className="text-white/40 font-body italic text-[10px] tracking-widest uppercase">
                      {character.theme} Elemental
                    </p>
                    <span className="w-10 h-[1px] bg-white/20" />
                  </div>
                </motion.div>

                {/* Voice Line Box - Stylized glassmorphism */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-6 relative group"
                >
                  <Sparkles className={`absolute -top-3 -left-3 w-8 h-8 ${isLegendary ? 'text-yellow-400' : 'text-white/20'} animate-pulse`} />
                  <p className="text-sm font-body italic text-white/80 leading-relaxed text-center">
                    "{character.voiceLine}"
                  </p>
                </motion.div>
              </div>

              {/* Legendary Shine Effect */}
              {isLegendary && (
                <motion.div
                  animate={{ x: ['100%', '-100%'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 z-10 pointer-events-none skew-x-12 w-[10%] bg-white/10 blur-3xl"
                />
              )}
            </div>

            {/* Bottom Actions for native feel */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-8 flex gap-4 w-full px-4"
            >
              <Button 
                variant="outline"
                className="flex-1 rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 h-14"
              >
                <Share2 size={18} className="mr-2" /> Share
              </Button>
              <Button 
                onClick={onClose}
                className="flex-[2] rounded-2xl bg-white text-black hover:bg-white/90 font-bold h-14"
              >
                COLLECT
              </Button>
              <Button 
                variant="outline"
                className="flex-1 rounded-2xl border-white/20 bg-white/5 text-white hover:bg-white/10 h-14"
              >
                <Download size={18} />
              </Button>
            </motion.div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};