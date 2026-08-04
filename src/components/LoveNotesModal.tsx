import { motion } from 'motion/react';
import { sounds } from '../utils/audio';
import { X, Heart, Sparkles, Feather } from 'lucide-react';

interface LoveNotesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LoveNotesModal({ isOpen, onClose }: LoveNotesModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
      <motion.div
        initial={{ scale: 0.8, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.8, opacity: 0, y: 20 }}
        className="w-full max-w-sm bg-gradient-to-b from-rose-50 to-pink-100 rounded-3xl p-6 shadow-2xl border-2 border-rose-200 relative overflow-hidden text-center"
      >
        <button
          onClick={() => {
            sounds.playClick();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/70 hover:bg-white text-rose-800 transition-colors shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center mx-auto mb-3 shadow-md">
          <Feather className="w-6 h-6" />
        </div>

        <h3 className="text-xl font-bold font-serif text-rose-950 mb-1 flex items-center justify-center gap-1.5">
          For My Best Girl, Antora <Heart className="w-4 h-4 fill-rose-500 text-rose-500 inline" />
        </h3>

        <div className="bg-white/80 rounded-2xl p-4 text-xs text-rose-950 font-medium leading-relaxed my-3 border border-rose-200/60 text-left shadow-2xs space-y-2">
          <p>Dearest Antora,</p>
          <p>
            If you're reading this, it means you passed the Secret Cat Guardian's test! 🐱 (Because as the password says, you truly are the absolute best!).
          </p>
          <p>
            I made this little app so that whenever you need a smile or a kiss, I'm right here giving you smooches anytime, anywhere! 💋
          </p>
          <p className="font-bold text-rose-700 text-right pt-2">
            Forever & Always Yours, <br />
            Rahat ❤️
          </p>
        </div>

        <button
          onClick={() => {
            sounds.playSmooch();
            onClose();
          }}
          className="w-full py-2.5 px-4 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-4 h-4 fill-white" />
          <span>Sending You Hugs & Kisses!</span>
        </button>
      </motion.div>
    </div>
  );
}
