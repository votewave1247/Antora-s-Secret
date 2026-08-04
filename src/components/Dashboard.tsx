import { useState } from 'react';
import { HomeTab } from '../types';
import { sounds } from '../utils/audio';
import { LoveMessagesCard } from './LoveMessagesCard';
import { CatSaysCard } from './CatSaysCard';
import { MiniGamesCard } from './MiniGamesCard';
import { FutureWishes } from './FutureWishes';
import { StickerStudio } from './StickerStudio';
import { motion, AnimatePresence } from 'motion/react';
import { Feather, Smile, Dices, Heart, Sparkles, Compass } from 'lucide-react';

interface DashboardProps {
  userPhotoUrl: string;
  onRetakePhoto: () => void;
  onOpenLoveNote: () => void;
}

export function Dashboard({ userPhotoUrl, onRetakePhoto, onOpenLoveNote }: DashboardProps) {
  const [activeTab, setActiveTab] = useState<HomeTab>('messages');

  return (
    <div className="flex flex-col items-center justify-start min-h-[85vh] px-3 py-2 max-w-md mx-auto relative z-10 pb-20">
      {/* Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 text-white rounded-3xl p-4 shadow-lg mb-3 relative overflow-hidden text-center border-2 border-white/60"
      >
        <div className="relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold tracking-wider uppercase mb-1 backdrop-blur-xs">
            <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
            <span>Antora's Little Universe</span>
          </div>

          <h2 className="text-lg font-extrabold font-serif leading-tight">
            Welcome Home, My Queen! 💗
          </h2>
          <p className="text-[11px] text-rose-100 font-medium opacity-90 mt-0.5">
            Your cozy digital kingdom made with love by Rahat
          </p>
        </div>

        {/* Floating Heart background elements */}
        <div className="absolute top-2 right-3 text-2xl opacity-30 select-none animate-pulse">💖</div>
        <div className="absolute bottom-1 left-3 text-xl opacity-20 select-none">✨</div>
      </motion.div>

      {/* Main Tab Content */}
      <div className="w-full">
        <AnimatePresence mode="wait">
          {activeTab === 'messages' && (
            <motion.div
              key="tab-messages"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <LoveMessagesCard />
            </motion.div>
          )}

          {activeTab === 'cat' && (
            <motion.div
              key="tab-cat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <CatSaysCard />
            </motion.div>
          )}

          {activeTab === 'games' && (
            <motion.div
              key="tab-games"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <MiniGamesCard />
            </motion.div>
          )}

          {activeTab === 'wishes' && (
            <motion.div
              key="tab-wishes"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <FutureWishes />
            </motion.div>
          )}

          {activeTab === 'stickers' && (
            <motion.div
              key="tab-stickers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <StickerStudio
                userPhotoUrl={userPhotoUrl}
                onRetakePhoto={onRetakePhoto}
                onOpenLoveNote={onOpenLoveNote}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="fixed bottom-3 left-1/2 -translate-x-1/2 w-[92%] max-w-sm bg-white/95 backdrop-blur-md border border-rose-200/90 rounded-2xl shadow-xl p-1.5 flex items-center justify-around z-40 text-[10px] font-bold text-rose-800">
        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('messages');
          }}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'messages' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-50'
          }`}
        >
          <Feather className="w-4 h-4" />
          <span>Messages</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('cat');
          }}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'cat' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-50'
          }`}
        >
          <Smile className="w-4 h-4" />
          <span>Cat Says</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('games');
          }}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'games' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-50'
          }`}
        >
          <Dices className="w-4 h-4" />
          <span>Games</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('wishes');
          }}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'wishes' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-50'
          }`}
        >
          <Compass className="w-4 h-4" />
          <span>Wishes</span>
        </button>

        <button
          onClick={() => {
            sounds.playClick();
            setActiveTab('stickers');
          }}
          className={`flex flex-col items-center gap-0.5 px-2.5 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeTab === 'stickers' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-50'
          }`}
        >
          <Heart className="w-4 h-4 fill-current" />
          <span>Stickers</span>
        </button>
      </nav>
    </div>
  );
}
