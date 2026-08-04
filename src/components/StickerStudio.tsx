import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { StickerItem } from '../types';
import { sounds } from '../utils/audio';
import {
  Heart,
  Download,
  Plus,
  Trash2,
  Sparkles,
  RotateCw,
  Maximize2,
  Minimize2,
  Smile,
  RefreshCcw,
  Volume2,
  Camera,
  Share2
} from 'lucide-react';

// Using generated image assets
import boyKissingImg from '../assets/images/boy_kissing_sticker_1785866623726.jpg';
import boyHeartImg from '../assets/images/boy_heart_sticker_1785866650269.jpg';
import catHappyImg from '../assets/images/cute_cat_happy_1785866638093.jpg';
import catDemandingImg from '../assets/images/cute_demanding_cat_1785866612302.jpg';

interface StickerStudioProps {
  userPhotoUrl: string;
  onRetakePhoto: () => void;
  onOpenLoveNote: () => void;
}

export function StickerStudio({ userPhotoUrl, onRetakePhoto, onOpenLoveNote }: StickerStudioProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Default initial sticker composition with Rahat kissing Antora
  const [stickers, setStickers] = useState<StickerItem[]>([
    {
      id: 'boy-kiss-1',
      type: 'boy_kiss',
      src: boyKissingImg,
      x: 18,
      y: 30,
      scale: 1.1,
      rotation: 12,
      flipX: false,
    },
    {
      id: 'kiss-mark-1',
      type: 'kiss_mark',
      text: '💋',
      x: 52,
      y: 28,
      scale: 1.3,
      rotation: -15,
    },
    {
      id: 'love-text-1',
      type: 'love_text',
      text: 'Antora is the best! 💕',
      x: 50,
      y: 82,
      scale: 1,
      rotation: 0,
    },
    {
      id: 'cat-happy-1',
      type: 'cat_happy',
      src: catHappyImg,
      x: 75,
      y: 65,
      scale: 0.8,
      rotation: -8,
    },
  ]);

  const [selectedStickerId, setSelectedStickerId] = useState<string | null>('boy-kiss-1');
  const [activeTab, setActiveTab] = useState<'presets' | 'add' | 'edit'>('presets');
  const [isExporting, setIsExporting] = useState(false);
  const [burstHearts, setBurstHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);

  // Presets
  const applyPreset = (presetName: string) => {
    sounds.playSuccess();
    if (presetName === 'cheek_kiss') {
      setStickers([
        { id: '1', type: 'boy_kiss', src: boyKissingImg, x: 18, y: 30, scale: 1.15, rotation: 10 },
        { id: '2', type: 'kiss_mark', text: '💋', x: 50, y: 35, scale: 1.4, rotation: -10 },
        { id: '3', type: 'love_text', text: 'MWAAAH! 💖', x: 50, y: 80, scale: 1.1, rotation: 0 },
        { id: '4', type: 'heart_bubble', text: '✨ Rahat Loves Antora ✨', x: 50, y: 12, scale: 0.9, rotation: 0 },
      ]);
    } else if (presetName === 'hug_attack') {
      setStickers([
        { id: '1', type: 'boy_heart', src: boyHeartImg, x: 20, y: 25, scale: 1.1, rotation: -8 },
        { id: '2', type: 'boy_kiss', src: boyKissingImg, x: 72, y: 30, scale: 1.0, rotation: 15 },
        { id: '3', type: 'cat_happy', src: catHappyImg, x: 50, y: 72, scale: 0.85, rotation: 0 },
        { id: '4', type: 'kiss_mark', text: '💋', x: 40, y: 40, scale: 1.5, rotation: 20 },
        { id: '5', type: 'love_text', text: 'My Entire World! 🥰', x: 50, y: 88, scale: 1, rotation: 0 },
      ]);
    } else if (presetName === 'kiss_shower') {
      setStickers([
        { id: '1', type: 'boy_kiss', src: boyKissingImg, x: 22, y: 32, scale: 1.2, rotation: 10 },
        { id: '2', type: 'kiss_mark', text: '💋', x: 48, y: 24, scale: 1.4, rotation: -12 },
        { id: '3', type: 'kiss_mark', text: '💋', x: 62, y: 42, scale: 1.2, rotation: 18 },
        { id: '4', type: 'kiss_mark', text: '💋', x: 38, y: 55, scale: 1.3, rotation: -25 },
        { id: '5', type: 'love_text', text: 'Kiss Attack! 💋💋💋', x: 50, y: 84, scale: 1.1, rotation: 0 },
      ]);
    }
  };

  // Trigger interactive Kiss Attack!
  const triggerKissAttack = () => {
    sounds.playSmooch();
    const newHearts = Array.from({ length: 10 }).map((_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
    }));
    setBurstHearts((prev) => [...prev, ...newHearts]);

    // Add a quick kiss mark sticker right near center
    const newSticker: StickerItem = {
      id: `kiss-${Date.now()}`,
      type: 'kiss_mark',
      text: ['💋', '💖', '💕', '🥰'][Math.floor(Math.random() * 4)],
      x: Math.random() * 40 + 30,
      y: Math.random() * 40 + 30,
      scale: Math.random() * 0.5 + 1,
      rotation: Math.random() * 60 - 30,
    };
    setStickers((prev) => [...prev, newSticker]);
    setSelectedStickerId(newSticker.id);

    setTimeout(() => {
      setBurstHearts((prev) => prev.filter((h) => !newHearts.some((nh) => nh.id === h.id)));
    }, 1500);
  };

  // Add sticker manually
  const addSticker = (type: StickerItem['type'], src?: string, text?: string) => {
    sounds.playClick();
    const newSticker: StickerItem = {
      id: `stk-${Date.now()}`,
      type,
      src,
      text,
      x: 50,
      y: 50,
      scale: 1,
      rotation: 0,
    };
    setStickers((prev) => [...prev, newSticker]);
    setSelectedStickerId(newSticker.id);
  };

  // Remove selected sticker
  const removeSticker = (id: string) => {
    sounds.playClick();
    setStickers((prev) => prev.filter((s) => s.id !== id));
    if (selectedStickerId === id) setSelectedStickerId(null);
  };

  // Update selected sticker properties
  const updateSelectedSticker = (updates: Partial<StickerItem>) => {
    if (!selectedStickerId) return;
    setStickers((prev) =>
      prev.map((s) => (s.id === selectedStickerId ? { ...s, ...updates } : s))
    );
  };

  // Render composite image onto Canvas to download as image file
  const downloadCompositeImage = async () => {
    sounds.playSuccess();
    setIsExporting(true);

    try {
      const canvas = document.createElement('canvas');
      canvas.width = 800;
      canvas.height = 800;
      const ctx = canvas.getContext('2d');

      if (!ctx) {
        setIsExporting(false);
        return;
      }

      // Helper to load image safely
      const loadImage = (src: string): Promise<HTMLImageElement> => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          if (src.startsWith('http://') || src.startsWith('https://')) {
            img.crossOrigin = 'anonymous';
          }
          img.onload = () => resolve(img);
          img.onerror = (e) => reject(e);
          img.src = src;
        });
      };

      // Draw background warm card
      ctx.fillStyle = '#fff0f3';
      ctx.fillRect(0, 0, 800, 800);

      // Load User photo
      let userImg: HTMLImageElement | null = null;
      try {
        userImg = await loadImage(userPhotoUrl);
      } catch (e) {
        console.warn('Could not load user photo for export:', e);
      }

      if (userImg) {
        // Draw user photo in circular frame at center
        ctx.save();
        ctx.beginPath();
        ctx.arc(400, 400, 260, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(userImg, 140, 140, 520, 520);
        ctx.restore();

        // Draw border ring
        ctx.lineWidth = 14;
        ctx.strokeStyle = '#f43f5e';
        ctx.beginPath();
        ctx.arc(400, 400, 260, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Preload all sticker images
      const stickerImgMap = new Map<string, HTMLImageElement>();
      for (const stk of stickers) {
        if (stk.src && !stickerImgMap.has(stk.src)) {
          try {
            const loadedStkImg = await loadImage(stk.src);
            stickerImgMap.set(stk.src, loadedStkImg);
          } catch (e) {
            console.warn('Failed to load sticker image:', stk.src, e);
          }
        }
      }

      // Render sticker items onto canvas
      stickers.forEach((stk) => {
        ctx.save();
        const posX = (stk.x / 100) * 800;
        const posY = (stk.y / 100) * 800;
        ctx.translate(posX, posY);
        ctx.rotate((stk.rotation * Math.PI) / 180);
        ctx.scale(stk.scale, stk.scale);

        if (stk.src && stickerImgMap.has(stk.src)) {
          const img = stickerImgMap.get(stk.src)!;
          ctx.drawImage(img, -70, -70, 140, 140);
        } else if (stk.text) {
          ctx.font = 'bold 36px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';

          if (stk.type === 'love_text') {
            ctx.fillStyle = '#ffffff';
            ctx.strokeStyle = '#e11d48';
            ctx.lineWidth = 8;
            ctx.strokeText(stk.text, 0, 0);
            ctx.fillText(stk.text, 0, 0);
          } else {
            ctx.font = '48px sans-serif';
            ctx.fillText(stk.text, 0, 0);
          }
        }
        ctx.restore();
      });

      // Add romantic watermark
      ctx.font = 'bold 20px Georgia, serif';
      ctx.fillStyle = '#e11d48';
      ctx.textAlign = 'center';
      ctx.fillText('Antora is the Best 💕 Rahat & Antora Forever', 400, 770);

      // Export data URL and trigger download link
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Antora_Kiss_Sticker_${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (e) {
      console.error('Error generating image sticker:', e);
    } finally {
      setIsExporting(false);
    }
  };

  const selectedSticker = stickers.find((s) => s.id === selectedStickerId);

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] px-3 py-3 max-w-md mx-auto relative z-10 pb-16">
      {/* Studio Header Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full bg-white/90 backdrop-blur-md rounded-3xl p-4 shadow-xl border border-rose-200 text-center relative overflow-hidden"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800 text-[11px] font-semibold">
            <Sparkles className="w-3 h-3 text-amber-500 fill-amber-300" />
            <span>Kissing Sticker Studio</span>
          </div>

          <button
            onClick={onOpenLoveNote}
            id="btn-read-note-studio"
            className="text-xs font-bold text-rose-600 hover:text-rose-800 underline flex items-center gap-1"
          >
            <Heart className="w-3 h-3 fill-rose-500 text-rose-500" /> Love Note
          </button>
        </div>

        {/* Dynamic Canvas / Stage Container */}
        <div
          ref={stageRef}
          className="relative w-72 h-72 mx-auto rounded-3xl overflow-hidden shadow-inner border-4 border-rose-300 bg-gradient-to-tr from-pink-100 via-rose-50 to-amber-50 my-2 select-none"
          onClick={() => setSelectedStickerId(null)}
        >
          {/* Antora's Photo in Center */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-rose-400 shadow-md">
              <img
                src={userPhotoUrl}
                alt="Antora's Selfie"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Interactive Floating Stickers */}
          {stickers.map((stk) => {
            const isSelected = stk.id === selectedStickerId;

            return (
              <motion.div
                key={stk.id}
                drag
                dragConstraints={stageRef}
                dragElastic={0.1}
                onDragStart={() => {
                  sounds.playClick();
                  setSelectedStickerId(stk.id);
                }}
                onDragEnd={(_, info) => {
                  if (!stageRef.current) return;
                  const rect = stageRef.current.getBoundingClientRect();
                  const newX = Math.min(Math.max(((info.point.x - rect.left) / rect.width) * 100, 5), 95);
                  const newY = Math.min(Math.max(((info.point.y - rect.top) / rect.height) * 100, 5), 95);

                  setStickers((prev) =>
                    prev.map((s) => (s.id === stk.id ? { ...s, x: newX, y: newY } : s))
                  );
                }}
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playClick();
                  setSelectedStickerId(stk.id);
                }}
                style={{
                  left: `${stk.x}%`,
                  top: `${stk.y}%`,
                  transform: `translate(-50%, -50%) scale(${stk.scale}) rotate(${stk.rotation}deg)`,
                }}
                className={`absolute cursor-grab active:cursor-grabbing transition-shadow ${
                  isSelected ? 'ring-2 ring-rose-500 ring-offset-2 rounded-xl z-30' : 'z-20'
                }`}
              >
                {stk.src ? (
                  <img
                    src={stk.src}
                    alt="Sticker"
                    className="w-20 h-20 object-contain drop-shadow-md pointer-events-none"
                    referrerPolicy="no-referrer"
                  />
                ) : stk.type === 'love_text' ? (
                  <div className="bg-rose-500 text-white font-extrabold text-xs px-3 py-1.5 rounded-full shadow-md whitespace-nowrap border-2 border-white">
                    {stk.text}
                  </div>
                ) : (
                  <div className="text-4xl drop-shadow-sm pointer-events-none select-none">
                    {stk.text}
                  </div>
                )}
              </motion.div>
            );
          })}

          {/* Burst Kiss Particles */}
          <AnimatePresence>
            {burstHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{ scale: 0, opacity: 1, left: `${h.x}%`, top: `${h.y}%` }}
                animate={{ scale: [1, 1.8], opacity: [1, 0], y: -40 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2 }}
                className="absolute text-3xl pointer-events-none z-40"
              >
                💋
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Bottom Watermark */}
          <div className="absolute bottom-1 left-0 right-0 text-[10px] font-bold text-rose-500/80 text-center pointer-events-none">
            ✨ Antora is the Best ✨
          </div>
        </div>

        {/* Smooch Kiss Attack Button! */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <button
            onClick={triggerKissAttack}
            id="btn-kiss-attack"
            className="w-full py-2.5 px-4 bg-gradient-to-r from-rose-500 via-pink-500 to-rose-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>GIVE HER A SMOOCH KISS! 💋</span>
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-rose-100 mb-3 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex-1 py-2 border-b-2 transition-colors ${
              activeTab === 'presets' ? 'border-rose-500 text-rose-600' : 'border-transparent text-gray-500'
            }`}
          >
            Presets
          </button>
          <button
            onClick={() => setActiveTab('add')}
            className={`flex-1 py-2 border-b-2 transition-colors ${
              activeTab === 'add' ? 'border-rose-500 text-rose-600' : 'border-transparent text-gray-500'
            }`}
          >
            + Add Sticker
          </button>
          <button
            onClick={() => setActiveTab('edit')}
            className={`flex-1 py-2 border-b-2 transition-colors ${
              activeTab === 'edit' ? 'border-rose-500 text-rose-600' : 'border-transparent text-gray-500'
            }`}
          >
            Adjust ({selectedStickerId ? '1 selected' : 'none'})
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'presets' && (
          <div className="grid grid-cols-3 gap-2 mb-3">
            <button
              onClick={() => applyPreset('cheek_kiss')}
              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-left transition-all"
            >
              <div className="text-lg mb-1">💋</div>
              <div className="text-[11px] font-bold text-rose-900">Cheek Kiss</div>
              <div className="text-[9px] text-rose-600">Smooch on cheek</div>
            </button>

            <button
              onClick={() => applyPreset('hug_attack')}
              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-left transition-all"
            >
              <div className="text-lg mb-1">🥰</div>
              <div className="text-[11px] font-bold text-rose-900">Bear Hug</div>
              <div className="text-[9px] text-rose-600">Big love heart</div>
            </button>

            <button
              onClick={() => applyPreset('kiss_shower')}
              className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-left transition-all"
            >
              <div className="text-lg mb-1">💋💋</div>
              <div className="text-[11px] font-bold text-rose-900">Kiss Attack</div>
              <div className="text-[9px] text-rose-600">Kiss explosion</div>
            </button>
          </div>
        )}

        {activeTab === 'add' && (
          <div className="flex items-center justify-around gap-1 p-2 bg-rose-50/70 rounded-2xl border border-rose-100 mb-3 overflow-x-auto">
            <button
              onClick={() => addSticker('boy_kiss', boyKissingImg)}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white text-[10px] font-bold text-rose-800 transition-colors"
            >
              <img src={boyKissingImg} className="w-10 h-10 object-contain rounded-lg shadow-2xs" referrerPolicy="no-referrer" />
              <span>Rahat Kiss</span>
            </button>

            <button
              onClick={() => addSticker('boy_heart', boyHeartImg)}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white text-[10px] font-bold text-rose-800 transition-colors"
            >
              <img src={boyHeartImg} className="w-10 h-10 object-contain rounded-lg shadow-2xs" referrerPolicy="no-referrer" />
              <span>Rahat Heart</span>
            </button>

            <button
              onClick={() => addSticker('cat_happy', catHappyImg)}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white text-[10px] font-bold text-rose-800 transition-colors"
            >
              <img src={catHappyImg} className="w-10 h-10 object-contain rounded-lg shadow-2xs" referrerPolicy="no-referrer" />
              <span>Happy Cat</span>
            </button>

            <button
              onClick={() => addSticker('kiss_mark', undefined, '💋')}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white text-[10px] font-bold text-rose-800 transition-colors"
            >
              <span className="text-2xl">💋</span>
              <span>Kiss Mark</span>
            </button>

            <button
              onClick={() => addSticker('love_text', undefined, 'Forever & Always 💕')}
              className="flex flex-col items-center gap-1 p-2 rounded-xl hover:bg-white text-[10px] font-bold text-rose-800 transition-colors"
            >
              <span className="text-xs bg-rose-500 text-white px-2 py-0.5 rounded-full font-bold">Banner</span>
              <span>Love Text</span>
            </button>
          </div>
        )}

        {activeTab === 'edit' && (
          <div className="p-3 bg-rose-50/70 rounded-2xl border border-rose-100 mb-3 text-xs">
            {selectedSticker ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-semibold text-rose-900">
                  <span>Adjusting Selected Sticker</span>
                  <button
                    onClick={() => removeSticker(selectedSticker.id)}
                    className="text-rose-600 hover:text-rose-800 flex items-center gap-1 text-[11px]"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-600">Size:</span>
                    <input
                      type="range"
                      min="0.5"
                      max="2.2"
                      step="0.1"
                      value={selectedSticker.scale}
                      onChange={(e) => updateSelectedSticker({ scale: parseFloat(e.target.value) })}
                      className="w-full accent-rose-500"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-gray-600">Rotate:</span>
                    <input
                      type="range"
                      min="-180"
                      max="180"
                      step="5"
                      value={selectedSticker.rotation}
                      onChange={(e) => updateSelectedSticker({ rotation: parseInt(e.target.value, 10) })}
                      className="w-full accent-rose-500"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-rose-500 py-2 font-medium">
                Tap any sticker on the photo to move, scale, or remove it!
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex items-center justify-between gap-2">
          <button
            onClick={() => {
              sounds.playClick();
              onRetakePhoto();
            }}
            id="btn-retake-from-studio"
            className="px-3 py-2 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-800 text-xs font-bold transition-all flex items-center gap-1"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>New Photo</span>
          </button>

          <button
            onClick={downloadCompositeImage}
            id="btn-download-sticker"
            disabled={isExporting}
            className="flex-1 py-2.5 px-4 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 disabled:opacity-50"
          >
            <Download className="w-4 h-4" />
            <span>{isExporting ? 'Saving Image...' : 'Save Sticker to Phone 📸'}</span>
          </button>
        </div>
      </motion.div>
    </div>
  );
}
