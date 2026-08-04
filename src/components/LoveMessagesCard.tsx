import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoveNote } from '../types';
import { sounds } from '../utils/audio';
import { Heart, RefreshCw, Bookmark, Sparkles, Feather, Send, Quote } from 'lucide-react';

const INITIAL_LOVE_NOTES: LoveNote[] = [
  {
    id: 'note-1',
    category: 'romantic',
    text: "Every single day with you feels like a quiet blessing. You make my world infinitely warmer, softer, and happier.",
    author: 'Rahat ❤️',
  },
  {
    id: 'note-3',
    category: 'future',
    text: "I can't wait for all our future adventures, cozy coffee mornings, late-night talks, and endless laughs together.",
    author: 'Rahat 🚀',
  },
  {
    id: 'note-4',
    category: 'appreciation',
    text: "Thank you for being my safest place, my best friend, and my favorite person to talk to every single day.",
    author: 'Rahat 💕',
  },
  {
    id: 'note-5',
    category: 'romantic',
    text: "If I had a flower for every time I thought of you, I'd be walking in my own garden forever.",
    author: 'Rahat 🌸',
  },
];

export function LoveMessagesCard() {
  const [notes, setNotes] = useState<LoveNote[]>(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('antora_love_notes') : null;
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const cleaned = parsed.filter((n: LoveNote) => n.category !== ('silly' as string));
          if (cleaned.length > 0) return cleaned;
        }
      }
    } catch (e) {
      console.warn('Storage read error:', e);
    }
    return INITIAL_LOVE_NOTES;
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [newNoteText, setNewNoteText] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('antora_love_notes', JSON.stringify(notes));
      }
    } catch (e) {
      console.warn('Storage write error:', e);
    }
  }, [notes]);

  const filteredNotes = notes.filter(
    (n) => selectedCategory === 'all' || n.category === selectedCategory
  );

  const currentNote = filteredNotes[currentIndex % filteredNotes.length] || INITIAL_LOVE_NOTES[0];

  const handleNext = () => {
    sounds.playClick();
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % filteredNotes.length);
    }, 150);
  };

  const toggleFavorite = () => {
    sounds.playClick();
    setNotes((prev) =>
      prev.map((n) => (n.id === currentNote.id ? { ...n, isFavorite: !n.isFavorite } : n))
    );
  };

  const handleAddNote = (e: FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;

    sounds.playSuccess();
    const createdNote: LoveNote = {
      id: `custom-${Date.now()}`,
      category: 'romantic',
      text: newNoteText.trim(),
      author: 'Antora & Rahat 💕',
      isFavorite: true,
    };

    setNotes((prev) => [createdNote, ...prev]);
    setNewNoteText('');
    setShowAddForm(false);
    setCurrentIndex(0);
  };

  return (
    <div className="w-full bg-white/90 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-rose-200 text-left relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center shadow-2xs">
            <Feather className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-rose-950 font-serif leading-none">
              A Message For You 💌
            </h3>
            <p className="text-[11px] text-rose-500 font-medium">Daily love thoughts from Rahat</p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setShowAddForm(!showAddForm);
          }}
          className="text-xs font-bold text-rose-600 hover:text-rose-800 bg-rose-50 border border-rose-200 px-2.5 py-1 rounded-full transition-colors flex items-center gap-1"
        >
          {showAddForm ? 'Close' : '+ Add Note'}
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1 text-[11px] font-semibold text-rose-800">
        {['all', 'romantic', 'future', 'appreciation'].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sounds.playClick();
              setSelectedCategory(cat);
              setCurrentIndex(0);
            }}
            className={`px-3 py-1 rounded-full capitalize whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-rose-500 text-white shadow-xs'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-700'
            }`}
          >
            {cat === 'all' ? '✨ All Notes' : cat}
          </button>
        ))}
      </div>

      {/* Add Custom Note Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleAddNote}
            className="mb-4 bg-rose-50 p-3 rounded-2xl border border-rose-200"
          >
            <label className="block text-xs font-bold text-rose-900 mb-1">
              Add a sweet note to our collection:
            </label>
            <textarea
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Write a cute note or reminder..."
              className="w-full p-2.5 bg-white border border-rose-200 rounded-xl text-xs text-rose-950 focus:outline-none focus:ring-2 focus:ring-rose-400 mb-2 resize-none h-20"
            />
            <button
              type="submit"
              className="w-full py-2 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl shadow-xs transition-colors flex items-center justify-center gap-1"
            >
              <Send className="w-3.5 h-3.5" /> Save Note
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Love Note Card Flip Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentNote.id}-${currentIndex}`}
          initial={{ rotateY: -90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: 90, opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="relative bg-gradient-to-tr from-rose-50 via-pink-50 to-amber-50 border-2 border-rose-200 rounded-2xl p-5 shadow-sm min-h-[160px] flex flex-col justify-between"
        >
          <Quote className="w-8 h-8 text-rose-300/60 absolute top-3 right-3 pointer-events-none" />

          <div>
            <span className="inline-block px-2 py-0.5 rounded-md bg-white/80 border border-rose-200 text-[10px] font-extrabold uppercase tracking-wider text-rose-600 mb-2">
              {currentNote.category}
            </span>
            <p className="text-xs sm:text-sm text-rose-950 font-serif leading-relaxed pr-6 font-medium">
              "{currentNote.text}"
            </p>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-rose-200/60 mt-3">
            <span className="text-[11px] font-bold text-rose-800 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-500 fill-amber-300" />
              {currentNote.author}
            </span>

            <button
              onClick={toggleFavorite}
              className="p-1.5 rounded-full hover:bg-rose-100 text-rose-600 transition-colors"
              title="Bookmark Favorite"
            >
              <Bookmark
                className={`w-4 h-4 ${currentNote.isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
              />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Card Nav Controls */}
      <div className="flex items-center justify-between mt-4">
        <span className="text-[11px] font-semibold text-rose-600/80">
          Note {((currentIndex % filteredNotes.length) + 1)} of {filteredNotes.length}
        </span>

        <button
          onClick={handleNext}
          className="px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-xs rounded-xl shadow-xs hover:from-rose-600 hover:to-pink-600 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
        >
          <span>Read Another Note</span>
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
