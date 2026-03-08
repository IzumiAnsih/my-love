"use client";

import React, { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

export const Sparkles = () => {
  const [sparkles, setSparkles] = useState<{ id: number; top: string; left: string; duration: string; size: string; type: 'sparkle' | 'heart' }[]>([]);

  useEffect(() => {
    const newSparkles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: `${2 + Math.random() * 6}s`,
      size: `${2 + Math.random() * 6}px`,
      type: Math.random() > 0.7 ? 'heart' : 'sparkle',
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((s) => (
        s.type === 'heart' ? (
          <div
            key={s.id}
            className="heart-sparkle"
            style={{
              top: s.top,
              left: s.left,
              '--duration': s.duration,
            } as React.CSSProperties}
          >
            <Heart size={8} fill="white" />
          </div>
        ) : (
          <div
            key={s.id}
            className="star-sparkle bg-primary/40"
            style={{
              top: s.top,
              left: s.left,
              width: s.size,
              height: s.size,
              '--duration': s.duration,
            } as React.CSSProperties}
          />
        )
      ))}
    </div>
  );
};