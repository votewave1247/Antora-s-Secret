import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { sounds } from '../utils/audio';
import { Lock, KeyRound, Sparkles, Heart, HelpCircle, ShieldAlert } from 'lucide-react';

// Using generated image paths
import catDemandingImg from '../assets/images/cute_demanding_cat_1785866612302.jpg';
import catHappyImg from '../assets/images/cute_cat_happy_1785866638093.jpg';

interface PasswordScreenProps {
  onSuccess: () => void;
}

export function PasswordScreen({ onSuccess }: PasswordScreenProps) {
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const [showHint, setShowHint] = useState(false);

  // Playful mock-threatening dialogue states
  const catDialogues = [
    "Halt! 🐱 This is a super secret place. Only the most special person can enter. Tell me the password or I will have to guard this door forever 😼",
    "Give me the secret password... OR ELSE I will meow loudly at 3 AM! 🐾",
    "No entry without the sacred phrase! Speak now or forever suffer kitty glares!",
  ];
  const [dialogueIndex, setDialogueIndex] = useState(0);

  const handleNextDialogue = () => {
    sounds.playMeow();
    setDialogueIndex((prev) => (prev + 1) % catDialogues.length);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPass = password.trim().toLowerCase();

    if (cleanPass === 'antora is the best') {
      setIsSuccess(true);
      setErrorMsg(null);
      sounds.playSuccess();
      sounds.playMeow();
      setTimeout(() => {
        onSuccess();
      }, 1800);
    } else {
      sounds.playWrong();
      sounds.playMeow();
      setShakeKey((prev) => prev + 1);
      setErrorMsg("Wrong password! 😸 Give it another try!");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[82vh] px-4 py-6 max-w-md mx-auto relative z-10">
      {/* Cozy Card Wrapper */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="w-full bg-white/85 backdrop-blur-md rounded-3xl p-6 shadow-xl border border-rose-200/80 text-center relative overflow-hidden"
      >
        {/* Header Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-semibold mb-4 shadow-2xs">
          <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
          <span>Little Universe Portal</span>
        </div>

        {/* Cute Cat Character */}
        <div className="relative my-2 flex flex-col items-center">
          {/* Speech Bubble */}
          <motion.div
            key={isSuccess ? 'success-bubble' : `bubble-${dialogueIndex}-${shakeKey}`}
            initial={{ scale: 0.8, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            onClick={handleNextDialogue}
            className="cursor-pointer mb-3 bg-gradient-to-r from-amber-50 to-rose-50 border border-amber-200 text-amber-950 p-3.5 rounded-2xl shadow-sm text-sm font-semibold relative max-w-[280px]"
          >
            {isSuccess ? (
              <span className="text-rose-700 flex items-center justify-center gap-1 font-bold">
                <Heart className="w-4 h-4 fill-rose-500 text-rose-500 inline" /> Access granted! Welcome, Antora 💗
              </span>
            ) : errorMsg ? (
              <span className="text-rose-700 font-bold">{errorMsg}</span>
            ) : (
              <span>{catDialogues[dialogueIndex]}</span>
            )}

            {/* Pointer triangle */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[8px] border-t-amber-200" />
          </motion.div>

          {/* Cat Avatar Image */}
          <motion.div
            key={isSuccess ? 'happy-cat' : 'demanding-cat'}
            animate={
              isSuccess
                ? { scale: [1, 1.15, 1], rotate: [0, 5, -5, 0] }
                : { y: [0, -6, 0] }
            }
            transition={
              isSuccess
                ? { duration: 0.6, repeat: Infinity, repeatType: 'reverse' }
                : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }
            }
            className="w-40 h-40 rounded-3xl overflow-hidden shadow-md border-4 border-white bg-amber-50 relative group cursor-pointer"
            onClick={handleNextDialogue}
          >
            <img
              src={isSuccess ? catHappyImg : catDemandingImg}
              alt="Secret Guardian Cat"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            {!isSuccess && (
              <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2 text-[10px] text-white font-bold">
                Tap cat to hear meow! 🐾
              </div>
            )}
          </motion.div>
        </div>

        {/* Title */}
        <h2 className="text-xl font-extrabold text-rose-950 font-serif mt-2 mb-1">
          {isSuccess ? "Access Granted, Welcome Inside! 💕" : "The Cat Guardian Demands Password! 🐱🔐"}
        </h2>
        <p className="text-xs text-rose-700/80 mb-5 max-w-xs mx-auto">
          {isSuccess
            ? "Preparing your cozy Little Universe..."
            : "This place is protected by the world's smallest and cutest security officer 😼 Give me the secret phrase so I can welcome you inside."}
        </p>

        {/* Password Form */}
        {!isSuccess && (
          <motion.form
            key={shakeKey}
            animate={{ x: shakeKey > 0 ? [-12, 12, -8, 8, -4, 4, 0] : 0 }}
            transition={{ duration: 0.4 }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-3 max-w-xs mx-auto text-left"
          >
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-rose-400">
                <KeyRound className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Type secret password..."
                id="input-password"
                className="w-full pl-10 pr-4 py-3 bg-rose-50/70 border border-rose-200 rounded-2xl text-rose-950 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 placeholder:text-rose-400/70 font-medium"
              />
            </div>

            <button
              type="submit"
              id="btn-submit-password"
              className="w-full py-3 px-4 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white font-bold text-sm rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <Lock className="w-4 h-4" />
              <span>Unlock Antora's Secret</span>
              <Sparkles className="w-4 h-4 fill-white" />
            </button>

            {/* Hint Toggle */}
            <div className="flex justify-center mt-1">
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setShowHint(!showHint);
                }}
                id="btn-toggle-hint"
                className="text-[11px] text-rose-600 hover:text-rose-800 underline flex items-center gap-1 font-medium"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? "Hide hint" : "Need a hint?"}</span>
              </button>
            </div>

            <AnimatePresence>
              {showHint && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="bg-rose-100/70 border border-rose-200 text-rose-900 text-xs p-3 rounded-xl text-center font-medium mt-1"
                >
                  💡 Hint: Standard truth in our relationship: <br />
                  <strong className="text-rose-700">"[Her Name] is the best"</strong>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.form>
        )}
      </motion.div>
    </div>
  );
}
