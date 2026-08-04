import { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FutureWish } from '../types';
import { sounds } from '../utils/audio';
import { Sparkles, Plus, Bookmark, Compass, Heart, Trash2, Send, Wand2 } from 'lucide-react';

const INITIAL_WISHES: FutureWish[] = [
  {
    id: 'wish-1',
    title: 'A Sunset Beach Stroll 🌅',
    category: 'travel',
    description: 'A place I want to take you... A quiet evening walk along a warm sandy beach holding hands while watching the sun drop into the sea.',
    timeframe: 'Someday soon',
    isFavorite: true,
  },
  {
    id: 'wish-2',
    title: 'Cozy Window Coffee Date ☕',
    category: 'cozy',
    description: 'One day we should... sit by a cozy cafe window on a rainy afternoon with warm pastries and endless laughter.',
    timeframe: 'Any cozy weekend',
    isFavorite: true,
  },
  {
    id: 'wish-3',
    title: 'Late Night Stargazing 🌌',
    category: 'dream',
    description: 'Something that would make you smile... laying under a blanket on a clear night pointing at stars and drinking hot cocoa.',
    timeframe: 'Clear night sky',
  },
  {
    id: 'wish-4',
    title: 'Baking a Giant Cake Together 🍰',
    category: 'activity',
    description: 'One day we should... try baking a messy homemade cake together (and eating all the chocolate frosting before it bakes)!',
    timeframe: 'Future baking date',
  },
  {
    id: 'wish-5',
    title: 'Our Fairy Light Reading Nook 📚✨',
    category: 'cozy',
    description: 'A future dream... setting up a tiny corner filled with warm fairy lights, soft pillows, and our favorite books & music.',
    timeframe: 'Future cozy corner',
  },
];

export function FutureWishes() {
  const [wishes, setWishes] = useState<FutureWish[]>(() => {
    try {
      const saved = typeof window !== 'undefined' ? localStorage.getItem('antora_future_wishes') : null;
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn('Storage read error:', e);
    }
    return INITIAL_WISHES;
  });

  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<FutureWish['category']>('dream');
  const [timeframe, setTimeframe] = useState('');

  useEffect(() => {
    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('antora_future_wishes', JSON.stringify(wishes));
      }
    } catch (e) {
      console.warn('Storage write error:', e);
    }
  }, [wishes]);

  const handleAddWish = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    sounds.playSuccess();
    const newWish: FutureWish = {
      id: `wish-${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      category,
      timeframe: timeframe.trim() || 'Future Wish ✨',
      isFavorite: true,
    };

    setWishes((prev) => [newWish, ...prev]);
    setTitle('');
    setDescription('');
    setTimeframe('');
    setShowAddForm(false);
  };

  const toggleFavorite = (id: string) => {
    sounds.playClick();
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, isFavorite: !w.isFavorite } : w))
    );
  };

  const deleteWish = (id: string) => {
    sounds.playClick();
    setWishes((prev) => prev.filter((w) => w.id !== id));
  };

  const filteredWishes = wishes.filter(
    (w) => selectedCategory === 'all' || w.category === selectedCategory
  );

  return (
    <div className="w-full bg-white/90 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-rose-200 text-left relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center shadow-2xs">
            <Sparkles className="w-4.5 h-4.5 fill-amber-300" />
          </div>
          <div>
            <h3 className="text-base font-bold text-rose-950 font-serif leading-none">
              Future Wishes ✨
            </h3>
            <p className="text-[11px] text-rose-500 font-medium">Dreams, hopes & things we want to do together</p>
          </div>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            setShowAddForm(!showAddForm);
          }}
          className="text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 px-3 py-1.5 rounded-xl transition-all shadow-2xs flex items-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Wish</span>
        </button>
      </div>

      {/* Category Filter Pills */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1 text-[11px] font-semibold text-rose-800">
        {['all', 'travel', 'cozy', 'activity', 'dream'].map((cat) => (
          <button
            key={cat}
            onClick={() => {
              sounds.playClick();
              setSelectedCategory(cat);
            }}
            className={`px-3 py-1 rounded-full capitalize whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-rose-500 text-white shadow-2xs'
                : 'bg-rose-50 hover:bg-rose-100 text-rose-700'
            }`}
          >
            {cat === 'all' ? '✨ All Wishes' : cat}
          </button>
        ))}
      </div>

      {/* Add New Wish Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleAddWish}
            className="mb-4 bg-gradient-to-tr from-amber-50 via-rose-50 to-pink-50 p-4 rounded-2xl border border-amber-200"
          >
            <h4 className="text-xs font-extrabold text-amber-950 mb-2 flex items-center gap-1">
              <Wand2 className="w-3.5 h-3.5 text-amber-500" /> Make a Future Wish Together
            </h4>

            <div className="space-y-2.5 text-xs">
              <div>
                <label className="block font-semibold text-rose-900 mb-1">Wish Title:</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., A trip to a cozy mountain cottage 🏔️"
                  required
                  className="w-full p-2 bg-white border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-semibold text-rose-900 mb-1">Type:</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as FutureWish['category'])}
                    className="w-full p-2 bg-white border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 font-medium capitalize"
                  >
                    <option value="dream">Dream 🌙</option>
                    <option value="travel">Travel 🌅</option>
                    <option value="cozy">Cozy ☕</option>
                    <option value="activity">Activity 🎨</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-rose-900 mb-1">Timeframe (Optional):</label>
                  <input
                    type="text"
                    value={timeframe}
                    onChange={(e) => setTimeframe(e.target.value)}
                    placeholder="e.g., One day soon"
                    className="w-full p-2 bg-white border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-rose-900 mb-1">Description / Hope:</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Start with 'One day we should...' or 'A place I want to take you...'"
                  required
                  className="w-full p-2 bg-white border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-400 h-16 resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-3 py-1.5 bg-rose-100 hover:bg-rose-200 text-rose-800 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold shadow-2xs flex items-center gap-1"
                >
                  <Send className="w-3 h-3" /> Save Wish
                </button>
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Wishes List */}
      <div className="grid grid-cols-1 gap-3">
        {filteredWishes.map((wish) => (
          <div
            key={wish.id}
            className="bg-gradient-to-r from-rose-50/80 via-amber-50/60 to-pink-50/80 rounded-2xl border border-rose-200/90 p-4 shadow-2xs relative group flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-extrabold text-amber-800 bg-amber-100/90 border border-amber-200 px-2.5 py-0.5 rounded-full capitalize">
                  {wish.category} ✨
                </span>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => toggleFavorite(wish.id)}
                    className="p-1 rounded-full text-rose-500 hover:bg-rose-100 transition-colors"
                  >
                    <Bookmark
                      className={`w-4 h-4 ${wish.isFavorite ? 'fill-rose-500' : ''}`}
                    />
                  </button>
                  <button
                    onClick={() => deleteWish(wish.id)}
                    className="p-1 rounded-full text-rose-400 hover:text-rose-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <h4 className="text-xs sm:text-sm font-bold text-rose-950 font-serif mb-1.5 flex items-center gap-1">
                <Compass className="w-3.5 h-3.5 text-amber-500 inline" />
                {wish.title}
              </h4>

              <p className="text-xs text-rose-900/90 leading-relaxed font-sans mb-2">
                "{wish.description}"
              </p>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-rose-200/60 text-[10px] font-bold text-rose-500">
              <span className="flex items-center gap-1">
                <Heart className="w-3 h-3 fill-rose-400 text-rose-400" />
                {wish.timeframe || 'Future Wish'}
              </span>
              <span className="text-amber-700 italic">For Antora & Rahat 💕</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
