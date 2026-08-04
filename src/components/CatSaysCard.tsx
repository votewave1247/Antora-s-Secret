import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CatQuote } from '../types';
import { sounds } from '../utils/audio';
import { Smile, Sparkles, Heart, Zap, RefreshCw } from 'lucide-react';

import catHappyImg from '../assets/images/cute_cat_happy_1785866638093.jpg';
import catDemandingImg from '../assets/images/cute_demanding_cat_1785866612302.jpg';

const CAT_QUOTES: CatQuote[] = [
  {
    id: 'cat-1',
    mood: 'mischievously_sweet',
    quote: "Rahat wanted me to tell you something important... you look extra pretty today! I tried to disagree because I am a professional cat with a reputation to maintain, but I failed. 😼💗",
    action: "*Paws at your screen affectionately*",
  },
  {
    id: 'cat-2',
    mood: 'demanding',
    quote: "Antora, where are my virtual treat treats?! You can't just unlock this universe without giving the guardian a tiny head pat! 😾💗",
    action: "*Taps foot eagerly*",
  },
  {
    id: 'cat-3',
    mood: 'purring',
    quote: "Purrrrr... You are Rahat's entire world, and honestly... I completely approve! 💖",
    action: "*Rolls on back for tummy rubs*",
  },
  {
    id: 'cat-4',
    mood: 'sleepy',
    quote: "Taking a cozy cat nap. Don't wake me unless Rahat brings snacks or you bring warm hugs! 💤💗",
    action: "*Curled up in a tiny fluffy donut*",
  },
  {
    id: 'cat-5',
    mood: 'dramatic',
    quote: "If you don't send Rahat a heart right now, I will dramatically purr next to your ear until you do! 😸💕",
    action: "*Nudges your hand gently*",
  },
  {
    id: 'cat-6',
    mood: 'purring',
    quote: "Scientific Kitty Fact: Rahat's heart grows 300% warmer whenever Antora smiles! 🌸🐾",
    action: "*Blinks slowly in love*",
  },
];

export function CatSaysCard() {
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [petCount, setPetCount] = useState(0);
  const [isPurring, setIsPurring] = useState(false);

  const currentQuote = CAT_QUOTES[quoteIndex % CAT_QUOTES.length];

  const handleNextQuote = () => {
    sounds.playMeow();
    setQuoteIndex((prev) => (prev + 1) % CAT_QUOTES.length);
  };

  const handlePetCat = () => {
    sounds.playPurr();
    setPetCount((prev) => prev + 1);
    setIsPurring(true);
    setTimeout(() => setIsPurring(false), 1200);
  };

  return (
    <div className="w-full bg-white/90 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-rose-200 text-left relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shadow-2xs">
            <Smile className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-rose-950 font-serif leading-none">
              Cat Says... 🐱
            </h3>
            <p className="text-[11px] text-amber-800 font-medium">Your playful cat guardian's daily thoughts</p>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full text-[11px] font-extrabold text-amber-900 flex items-center gap-1">
          <Zap className="w-3 h-3 text-amber-500 fill-amber-400" />
          <span>{petCount} Cat Pets 🐾</span>
        </div>
      </div>

      {/* Interactive Mascot Area */}
      <div className="flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-amber-50/80 via-orange-50/60 to-rose-50/80 p-4 rounded-2xl border border-amber-200/80 my-2">
        {/* Cat Avatar with Purr Animation */}
        <motion.div
          animate={
            isPurring
              ? { scale: [1, 1.1, 1], rotate: [0, 6, -6, 0] }
              : { y: [0, -5, 0] }
          }
          transition={{ duration: isPurring ? 0.3 : 2.5, repeat: Infinity }}
          onClick={handlePetCat}
          className="w-28 h-28 sm:w-32 sm:h-32 rounded-2xl overflow-hidden shadow-md border-3 border-white bg-amber-100 flex-shrink-0 cursor-pointer relative group"
        >
          <img
            src={currentQuote.mood === 'purring' ? catHappyImg : catDemandingImg}
            alt="Mischievous Guardian Cat"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />

          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold text-center p-1 backdrop-blur-2xs">
            Tap to Pet Me! 🐾
          </div>

          {isPurring && (
            <div className="absolute inset-0 bg-rose-400/20 flex items-center justify-center text-xl font-bold text-rose-600 animate-ping">
              💕
            </div>
          )}
        </motion.div>

        {/* Speech Bubble Quote */}
        <div className="flex-1 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuote.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div className="bg-white p-3.5 rounded-xl border border-amber-200 shadow-2xs relative">
                <p className="text-xs sm:text-sm font-semibold text-rose-950 font-sans leading-snug mb-2">
                  "{currentQuote.quote}"
                </p>
                <div className="text-[10px] text-amber-800/80 italic font-medium">
                  {currentQuote.action}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-3">
            <button
              onClick={handlePetCat}
              className="text-[11px] font-bold text-rose-600 hover:text-rose-800 underline flex items-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" /> Give Pet / Treat
            </button>

            <button
              onClick={handleNextQuote}
              className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-2xs transition-all flex items-center gap-1 cursor-pointer active:scale-95"
            >
              <span>Next Cat Thought</span>
              <RefreshCw className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
