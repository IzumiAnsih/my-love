"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Star, Share2, Heart, Download } from 'lucide-react';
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

  const getRarityGlow = () => {
    if (isLegendary) return 'shadow-[0_0_100px_rgba(255,215,0,0.3)]';
    if (isRare) return 'shadow-[0_0_80px_rgba(168,85,247,0.2)]';
    return 'shadow-[0_0_60px_rgba(59,130,246,0.1)]';
  };

  const getRarityGradient = () => {
    if (isLegendary) return 'from-primary/20 via-primary/5 to-transparent';
    if (isRare) return 'from-accent/20 via-accent/5 to-transparent';
    return 'from-blue-500/10 via-blue-500/5 to-transparent';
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
            className="absolute inset-0 bg-black/95 backdrop-blur-3xl"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 50 }}
            className="relative w-full h-full max-w-lg flex flex-col p-4 items-center justify-center"
          >
            {/* Card Content */}
            <div className={`glass-card relative w-full aspect-[9/16] rounded-[3rem] overflow-hidden flex flex-col ${getRarityGlow()} border-t border-white/10 group`}>
              {/* Shiny CSS Overlay for High Rarity */}
              {(isLegendary || isRare) && <div className="shiny-overlay" />}
              
              {/* Background Glow */}
              <div className={`absolute inset-0 bg-gradient-to-b ${getRarityGradient()}`} />
              
              {/* Hero Image */}
              <div className="relative flex-1 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full w-full"
                >
                  <Image
                    src={character.imageUrl}
                    alt={character.name}
                    fill
                    className="object-cover object-top filter brightness-110"
                    priority
                    data-ai-hint="anime masterpiece"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                
                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-8 right-8 z-30 w-12 h-12 rounded-full bg-black/40 backdrop-blur-xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Character Details */}
              <div className="relative p-8 pb-12 space-y-6 flex flex-col bg-background/80 backdrop-blur-sm">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-center"
                >
                  <div className="flex justify-center gap-1.5 mb-4">
                    {Array.from({ length: character.rarity }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.6 + i * 0.1, type: "spring" }}
                      >
                        <Star className={`w-6 h-6 fill-current ${
                          isLegendary ? 'text-primary' : isRare ? 'text-accent' : 'text-blue-400'
                        }`} />
                      </motion.div>
                    ))}
                  </div>
                  <h2 className="text-4xl font-headline text-white leading-tight tracking-wide uppercase">
                    {character.name}
                  </h2>
                  <div className="mt-2 flex items-center justify-center gap-3">
                    <span className="w-8 h-[1px] bg-white/10" />
                    <p className="text-primary font-body text-[10px] tracking-[0.3em] uppercase font-bold">
                      {character.theme} SOUL
                    </p>
                    <span className="w-8 h-[1px] bg-white/10" />
                  </div>
                </motion.div>

                {/* Message Box */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="bg-white/5 border border-white/10 rounded-[2rem] p-8 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 p-2">
                    <Sparkles className={`w-5 h-5 ${isLegendary ? 'text-primary' : 'text-white/20'}`} />
                  </div>
                  <p className="text-base font-body italic text-white/90 leading-relaxed text-center font-medium">
                    "{character.voiceLine}"
                  </p>
                  <div className="absolute bottom-0 right-0 p-2">
                    <Heart className={`w-5 h-5 fill-current ${isLegendary ? 'text-primary' : 'text-white/20'}`} />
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
                className="flex-[2] rounded-3xl bg-primary text-black hover:bg-primary/90 font-extrabold h-16 tracking-widest text-lg"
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
