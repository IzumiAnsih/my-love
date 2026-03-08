
"use client";

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, Star } from 'lucide-react';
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

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-accent/20 backdrop-blur-md"
          />
          
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 50 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 50 }}
            className={`relative w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden border-8 ${
              isLegendary ? 'border-yellow-400' : 'border-primary/20'
            }`}
          >
            {isLegendary && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 pointer-events-none z-10 bg-gradient-to-tr from-yellow-200/40 via-transparent to-yellow-200/40"
              />
            )}

            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/10 hover:bg-black/20 transition-colors"
            >
              <X className="w-5 h-5 text-white" />
            </button>

            <div className="relative h-96 w-full">
              <Image
                src={character.imageUrl}
                alt={character.name}
                fill
                className="object-cover"
                data-ai-hint="gacha anime character"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  <div className="flex gap-1 mb-2">
                    {Array.from({ length: character.rarity }).map((_, i) => (
                      <Star key={i} className={`w-5 h-5 fill-current ${isLegendary ? 'text-yellow-400' : 'text-primary'}`} />
                    ))}
                  </div>
                  <h2 className="text-3xl font-headline text-white leading-tight">
                    {character.name}
                  </h2>
                  <p className="text-white/60 font-body italic text-sm">
                    {character.theme} Archetype
                  </p>
                </motion.div>
              </div>
            </div>

            <div className="p-8 bg-white space-y-6">
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="space-y-4"
              >
                <div className="relative">
                  <Sparkles className={`absolute -top-6 -left-2 w-6 h-6 ${isLegendary ? 'text-yellow-500' : 'text-primary/40'}`} />
                  <p className="text-xl font-body italic text-accent leading-relaxed text-center px-4">
                    "{character.voiceLine}"
                  </p>
                </div>
                
                <div className="flex justify-center pt-4">
                  <Button 
                    onClick={onClose}
                    variant="outline"
                    className="rounded-full px-10 border-primary text-primary hover:bg-primary/10 font-headline"
                  >
                    CONTINUE
                  </Button>
                </div>
              </motion.div>
            </div>

            {isLegendary && (
              <motion.div
                className="absolute inset-0 pointer-events-none z-0 border-[20px] border-yellow-400/10 blur-xl"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
