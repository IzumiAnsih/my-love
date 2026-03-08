"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Heart, Mic2, Share2, Volume2, Flower2 } from 'lucide-react';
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
      const timer = setTimeout(() => setIsChiming(false), 2500);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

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
            <div className={`glass-card relative w-full aspect-[9/16] rounded-[3.5rem] overflow-hidden flex flex-col border-t border-white/10 ${isLegendary ? 'legendary-card' : ''}`}>
              
              {/* Hero Image Section */}
              <div className="relative flex-1 overflow-hidden">
                <motion.div
                  initial={{ scale: 1.3, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.2, ease: "circOut" }}
                  className="h-full w-full"
                >
                  <Image
                    src={character.imageUrl}
                    alt={character.name}
                    fill
                    className="object-cover object-top filter contrast-110 saturate-125"
                    priority
                  />
                </motion.div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                
                {/* Voice Artist Tag */}
                <motion.div 
                  initial={{ x: -100, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="absolute top-10 left-10 z-30 flex items-center gap-2 bg-primary/20 backdrop-blur-2xl px-5 py-2.5 rounded-full border border-primary/30 shadow-lg"
                >
                  <Mic2 className={`w-4 h-4 ${isChiming ? 'animate-bounce' : ''} text-white`} />
                  <span className="text-[10px] text-white font-black tracking-[0.3em] uppercase">ROSE VOICE</span>
                </motion.div>

                {/* Close Button */}
                <button
                  onClick={onClose}
                  className="absolute top-10 right-10 z-30 w-12 h-12 rounded-full bg-black/40 backdrop-blur-2xl border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Character Details Section */}
              <div className="relative p-10 pb-14 space-y-8 flex flex-col bg-black/40 backdrop-blur-2xl">
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="text-center"
                >
                  <div className="flex justify-center gap-3 mb-6">
                    {Array.from({ length: character.rarity }).map((_, i) => (
                      <motion.div
                        key={i}
                        initial={{ scale: 0, rotate: -45 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.8 + i * 0.1, type: "spring" }}
                      >
                        <Flower2 className={`w-7 h-7 fill-current ${
                          isLegendary ? 'text-amber-400' : isRare ? 'text-primary' : 'text-white/40'
                        }`} />
                      </motion.div>
                    ))}
                  </div>
                  <h2 className={`text-3xl font-headline leading-tight tracking-wide uppercase font-black ${isLegendary ? 'text-amber-100' : 'text-white'}`}>
                    {character.name}
                  </h2>
                  <p className="mt-3 text-primary font-body text-[10px] tracking-[0.5em] uppercase font-black opacity-80">
                    {character.theme} BLOOM
                  </p>
                </motion.div>

                {/* Romantic Message Box */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1 }}
                  className="bg-primary/10 border border-primary/20 rounded-[2.5rem] p-10 relative overflow-hidden shadow-inner"
                >
                  <div className="absolute top-0 left-0 p-4 opacity-30">
                    <Sparkles className="w-6 h-6 text-primary" />
                  </div>
                  <p className="text-sm font-body italic text-white/95 leading-relaxed text-center font-semibold">
                    "{character.voiceLine}"
                  </p>
                  <div className="absolute bottom-0 right-0 p-4 opacity-30">
                    <Volume2 className={`w-6 h-6 ${isChiming ? 'text-primary animate-pulse' : 'text-white/40'}`} />
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Post-Reveal Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              className="mt-10 flex gap-5 w-full px-6"
            >
              <Button 
                variant="outline"
                className="flex-1 rounded-[2rem] border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 h-18 font-black tracking-widest text-xs"
              >
                <Share2 size={18} className="mr-2" /> SHARE ROSE
              </Button>
              <Button 
                onClick={onClose}
                className="flex-[2] rounded-[2rem] bg-primary text-white hover:bg-primary/90 font-black h-18 tracking-[0.3em] text-lg shadow-2xl shadow-primary/30"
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