"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const RosePetals = () => {
  const [petals, setPetals] = useState<{ id: number; left: string; duration: string; size: string; delay: string; rotation: string }[]>([]);

  useEffect(() => {
    const newPetals = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${6 + Math.random() * 10}s`,
      size: `${15 + Math.random() * 25}px`,
      delay: `${-Math.random() * 20}s`,
      rotation: `${Math.random() * 360}deg`,
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {petals.map((p) => (
        <div
          key={p.id}
          className="petal"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            '--duration': p.duration,
            animationDelay: p.delay,
          } as React.CSSProperties}
        >
          <svg
            viewBox="0 0 100 100"
            fill="currentColor"
            className="text-primary/40"
            style={{ transform: `rotate(${p.rotation})` }}
          >
            <path d="M50 0 C70 30 100 50 100 70 C100 90 70 100 50 100 C30 100 0 90 0 70 C0 50 30 30 50 0" />
          </svg>
        </div>
      ))}
    </div>
  );
};