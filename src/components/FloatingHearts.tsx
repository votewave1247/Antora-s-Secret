import { motion } from 'motion/react';
import { useMemo } from 'react';

export function FloatingHearts() {
  const hearts = useMemo(() => {
    return Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 92 + 4}%`,
      size: Math.random() * 16 + 12,
      duration: Math.random() * 6 + 6,
      delay: Math.random() * 4,
      symbol: ['💖', '💕', '✨', '🐾', '🌸', '💘'][Math.floor(Math.random() * 6)],
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute opacity-40 select-none"
          style={{
            left: h.left,
            fontSize: `${h.size}px`,
            bottom: '-10%',
          }}
          animate={{
            y: ['0vh', '-115vh'],
            x: ['0px', `${(h.id % 2 === 0 ? 1 : -1) * (20 + Math.random() * 20)}px`],
            opacity: [0, 0.6, 0.6, 0],
            rotate: [0, (h.id % 2 === 0 ? 15 : -15)],
          }}
          transition={{
            duration: h.duration,
            repeat: Infinity,
            delay: h.delay,
            ease: 'easeInOut',
          }}
        >
          {h.symbol}
        </motion.div>
      ))}

      {/* Warm Cozy Ambient Radial Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-4 w-80 h-80 bg-amber-100/40 rounded-full blur-3xl pointer-events-none" />
    </div>
  );
}
