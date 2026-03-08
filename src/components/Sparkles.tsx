
"use client";

import React, { useEffect, useState } from 'react';

export const Sparkles = () => {
  const [sparkles, setSparkles] = useState<{ id: number; top: string; left: string; duration: string; size: string }[]>([]);

  useEffect(() => {
    const newSparkles = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      duration: `${2 + Math.random() * 4}s`,
      size: `${2 + Math.random() * 4}px`,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((s) => (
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
      ))}
    </div>
  );
};
