
"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic2, Loader2, RefreshCw } from 'lucide-react';
import { generateVoiceLineIdeas } from '@/ai/flows/generate-voice-line-ideas';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

export const VoiceLineTool = () => {
  const [name, setName] = useState('');
  const [rarity, setRarity] = useState('5');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<string[]>([]);

  const handleGenerate = async () => {
    if (!name) return;
    setLoading(true);
    try {
      const result = await generateVoiceLineIdeas({
        characterName: name,
        rarity: parseInt(rarity),
      });
      setIdeas(result.voiceLines);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white/50 backdrop-blur-md rounded-2xl p-6 border border-primary/20 shadow-lg h-full">
      <div className="flex items-center gap-2 mb-4">
        <Mic2 className="w-6 h-6 text-primary" />
        <h3 className="text-xl font-headline text-accent">Voice Line Idea Tool</h3>
      </div>
      
      <div className="space-y-4">
        <div className="grid grid-cols-3 gap-2">
          <Input 
            placeholder="Character Name" 
            className="col-span-2 bg-white/50 border-primary/20"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Select value={rarity} onValueChange={setRarity}>
            <SelectTrigger className="bg-white/50 border-primary/20">
              <SelectValue placeholder="Rarity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3">3 Star</SelectItem>
              <SelectItem value="4">4 Star</SelectItem>
              <SelectItem value="5">5 Star</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <Button 
          onClick={handleGenerate} 
          disabled={loading || !name}
          className="w-full bg-accent hover:bg-accent/90 text-white rounded-full font-headline gap-2"
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          GENERATE IDEAS
        </Button>

        <div className="mt-4 space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
          <AnimatePresence mode="popLayout">
            {ideas.map((idea, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-3 bg-primary/5 border border-primary/10 rounded-lg text-sm font-body italic text-accent/80"
              >
                "{idea}"
              </motion.div>
            ))}
          </AnimatePresence>
          {ideas.length === 0 && !loading && (
            <p className="text-xs text-muted-foreground text-center italic py-4">
              Enter a name to spark new creative voice lines...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
