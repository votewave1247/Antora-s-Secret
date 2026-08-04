import { AppStep } from '../types';
import { sounds } from '../utils/audio';
import { Volume2, VolumeX, Heart, Sparkles, BookOpen } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  currentStep: AppStep;
  onSelectStep: (step: AppStep) => void;
  unlocked: boolean;
  onOpenLoveNote: () => void;
}

export function Header({ currentStep, onSelectStep, unlocked, onOpenLoveNote }: HeaderProps) {
  const [muted, setMuted] = useState(!sounds.enabled);

  const toggleMute = () => {
    sounds.enabled = !sounds.enabled;
    setMuted(!sounds.enabled);
    if (sounds.enabled) sounds.playClick();
  };

  return (
    <header className="relative z-20 flex items-center justify-between px-4 py-3 bg-white/70 backdrop-blur-md border-b border-rose-100 shadow-xs rounded-b-2xl max-w-md mx-auto">
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-rose-400 to-pink-300 flex items-center justify-center text-white shadow-sm font-semibold">
          <Heart className="w-5 h-5 fill-white text-rose-400" />
        </div>
        <div>
          <h1 className="text-base font-bold text-rose-950 flex items-center gap-1 font-serif tracking-tight">
            Antora's Secret <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300 inline" />
          </h1>
          <p className="text-[11px] text-rose-500 font-medium leading-none">Made with love by Rahat</p>
        </div>
      </div>

      <div className="flex items-center gap-1.5">
        {unlocked && (
          <button
            onClick={() => {
              sounds.playClick();
              onOpenLoveNote();
            }}
            id="btn-love-note"
            className="p-2 rounded-full bg-rose-100/80 hover:bg-rose-200 text-rose-700 transition-colors flex items-center justify-center shadow-2xs"
            title="Read Love Note"
          >
            <BookOpen className="w-4 h-4" />
          </button>
        )}

        {unlocked && (
          <div className="flex bg-rose-100/60 p-1 rounded-full text-xs font-medium text-rose-800">
            <button
              onClick={() => {
                sounds.playClick();
                onSelectStep(AppStep.CAMERA);
              }}
              id="nav-step-camera"
              className={`px-2.5 py-1 rounded-full transition-all ${
                currentStep === AppStep.CAMERA ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-200/50'
              }`}
            >
              Camera
            </button>
            <button
              onClick={() => {
                sounds.playClick();
                onSelectStep(AppStep.HOME);
              }}
              id="nav-step-home"
              className={`px-2.5 py-1 rounded-full transition-all ${
                currentStep === AppStep.HOME || currentStep === AppStep.STICKER_STUDIO
                  ? 'bg-rose-500 text-white shadow-2xs'
                  : 'hover:bg-rose-200/50'
              }`}
            >
              Universe
            </button>
          </div>
        )}

        <button
          onClick={toggleMute}
          id="btn-toggle-sound"
          className="p-2 rounded-full bg-rose-100/80 hover:bg-rose-200 text-rose-700 transition-colors flex items-center justify-center shadow-2xs"
          title={muted ? 'Unmute cozy sounds' : 'Mute cozy sounds'}
        >
          {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>
      </div>
    </header>
  );
}
