import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WouldYouRatherItem, CuteQuestion, LoveChallenge } from '../types';
import { sounds } from '../utils/audio';
import { Dices, Sparkles, Heart, CheckCircle2, HelpCircle, Trophy, RefreshCw } from 'lucide-react';

const WOULD_YOU_RATHER_DATA: WouldYouRatherItem[] = [
  {
    id: 'wyr-1',
    optionA: 'Spend a cozy rainy evening bingeing movies in blankets 🌧️🍿',
    optionB: 'Go on a late night food run with loud music & laughs 🚗🍟',
    rahatChoiceHint: "Rahat picked Option A! (Though he'd do both as long as he's with you 💕)",
  },
  {
    id: 'wyr-2',
    optionA: 'Rahat cooks a sweet dinner for you 👨‍🍳',
    optionB: 'You both order unlimited pizza & desserts in pajamas 🍕🎂',
    rahatChoiceHint: "Rahat picked Option B so we can eat twice as many desserts together! 😋",
  },
  {
    id: 'wyr-3',
    optionA: 'Have a magical teleportation button straight to each other 🔮',
    optionB: 'Have a mind-reading ring to instantly know when you miss each other 💍',
    rahatChoiceHint: "Rahat picked Option A instantly! Zero distance allowed! ✈️💖",
  },
  {
    id: 'wyr-4',
    optionA: 'Rahat gives you a warm hug that lasts until you stop smiling 🤍',
    optionB: 'Rahat plans a surprise day where everything is your favorite ✨',
    rahatChoiceHint: "Rahat picked both because giving you warm hugs and making a day full of your favorite things is his greatest joy! 💕",
  },
];

const CUTE_QUESTIONS_DATA: CuteQuestion[] = [
  {
    id: 'q-1',
    question: "Which name from Rahat feels the most special to you? 💗",
    options: ["Pakhi 🕊️", "Antora 💗", "Antor Pakhi 🐦"],
    context: "These names are special because they are my little ways of showing how close you are to me.",
  },
  {
    id: 'q-2',
    question: "What is your absolute favorite tiny detail about Rahat?",
    context: "Rahat says: 'My favorite detail about Antora is the cute way her eyes sparkle when she laughs!'",
  },
  {
    id: 'q-3',
    question: "If we could jump into any romantic movie scene together right now, which one would it be?",
    context: "Rahat says: 'Any scene where we are sitting by a cozy cafe window holding hands.'",
  },
  {
    id: 'q-4',
    question: "What is a sweet moment together that always brings a smile to your face?",
    context: "Rahat says: 'When we first talked for hours and time just completely vanished.'",
  },
];

const LOVE_CHALLENGES_DATA: LoveChallenge[] = [
  {
    id: 'ch-1',
    title: 'The Voice Note Smooch 🎙️',
    task: 'Send Rahat a 5-second voice note saying "Mwaah!" right now!',
    reward: 'Reward: Rahat owes you 100 hugs and a sweet dessert!',
  },
  {
    id: 'ch-2',
    title: 'Silly Face Selfie 😜',
    task: 'Take a cute silly face selfie and send it to Rahat with zero explanation!',
    reward: 'Reward: 1000 Secret Cat Points 🐾',
  },
  {
    id: 'ch-3',
    title: 'Complement Attack 💕',
    task: 'Next time you talk to Rahat, tell him 3 things you love about him without giggling!',
    reward: 'Reward: Instant romantic head scratches!',
  },
  {
    id: 'ch-4',
    title: 'Queen Command 👑',
    task: 'Tell Rahat what snack he must order or make for you next time you meet!',
    reward: 'Reward: Snack delivered on a silver platter!',
  },
];

export function MiniGamesCard() {
  const [activeGame, setActiveGame] = useState<'wyr' | 'questions' | 'challenges'>('wyr');

  // Wyr state
  const [wyrIndex, setWyrIndex] = useState(0);
  const [votedOption, setVotedOption] = useState<'A' | 'B' | null>(null);

  // Questions state
  const [qIndex, setQIndex] = useState(0);
  const [showRahatAnswer, setShowRahatAnswer] = useState(false);

  // Challenges state
  const [chIndex, setChIndex] = useState(0);
  const [completedChallenges, setCompletedChallenges] = useState<string[]>([]);

  const currentWyr = WOULD_YOU_RATHER_DATA[wyrIndex % WOULD_YOU_RATHER_DATA.length];
  const currentQ = CUTE_QUESTIONS_DATA[qIndex % CUTE_QUESTIONS_DATA.length];
  const currentCh = LOVE_CHALLENGES_DATA[chIndex % LOVE_CHALLENGES_DATA.length];

  const handleVoteWyr = (option: 'A' | 'B') => {
    sounds.playSuccess();
    setVotedOption(option);
  };

  const nextWyr = () => {
    sounds.playClick();
    setVotedOption(null);
    setWyrIndex((prev) => (prev + 1) % WOULD_YOU_RATHER_DATA.length);
  };

  const nextQ = () => {
    sounds.playClick();
    setShowRahatAnswer(false);
    setQIndex((prev) => (prev + 1) % CUTE_QUESTIONS_DATA.length);
  };

  const nextCh = () => {
    sounds.playClick();
    setChIndex((prev) => (prev + 1) % LOVE_CHALLENGES_DATA.length);
  };

  const completeChallenge = (id: string) => {
    sounds.playSuccess();
    if (!completedChallenges.includes(id)) {
      setCompletedChallenges((prev) => [...prev, id]);
    }
  };

  return (
    <div className="w-full bg-white/90 backdrop-blur-md rounded-3xl p-5 shadow-xl border border-rose-200 text-left relative overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-pink-100 text-pink-600 flex items-center justify-center shadow-2xs">
            <Dices className="w-4.5 h-4.5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-rose-950 font-serif leading-none">
              Make Me Smile 🎲
            </h3>
            <p className="text-[11px] text-pink-600 font-medium">Mini games & couple quizzes for Antora</p>
          </div>
        </div>
      </div>

      {/* Game Mode Tabs */}
      <div className="flex bg-rose-50 p-1 rounded-2xl border border-rose-200 mb-4 text-xs font-bold text-rose-800">
        <button
          onClick={() => {
            sounds.playClick();
            setActiveGame('wyr');
          }}
          className={`flex-1 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeGame === 'wyr' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-100'
          }`}
        >
          Would You Rather
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            setActiveGame('questions');
          }}
          className={`flex-1 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeGame === 'questions' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-100'
          }`}
        >
          Cute Questions
        </button>
        <button
          onClick={() => {
            sounds.playClick();
            setActiveGame('challenges');
          }}
          className={`flex-1 py-1.5 rounded-xl transition-all cursor-pointer ${
            activeGame === 'challenges' ? 'bg-rose-500 text-white shadow-2xs' : 'hover:bg-rose-100'
          }`}
        >
          Challenges
        </button>
      </div>

      {/* Game Content */}
      <div className="min-h-[190px]">
        {/* WOULD YOU RATHER */}
        {activeGame === 'wyr' && (
          <div>
            <p className="text-xs font-bold text-rose-900 mb-2">Pick your answer to see Rahat's choice:</p>
            <div className="space-y-2 mb-3">
              <button
                onClick={() => handleVoteWyr('A')}
                className={`w-full p-3 rounded-2xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                  votedOption === 'A'
                    ? 'bg-rose-500 text-white border-rose-600 shadow-md scale-102'
                    : 'bg-rose-50/70 hover:bg-rose-100/80 text-rose-950 border-rose-200'
                }`}
              >
                A: {currentWyr.optionA}
              </button>

              <button
                onClick={() => handleVoteWyr('B')}
                className={`w-full p-3 rounded-2xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                  votedOption === 'B'
                    ? 'bg-rose-500 text-white border-rose-600 shadow-md scale-102'
                    : 'bg-rose-50/70 hover:bg-rose-100/80 text-rose-950 border-rose-200'
                }`}
              >
                B: {currentWyr.optionB}
              </button>
            </div>

            <AnimatePresence>
              {votedOption && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-amber-50 p-3 rounded-xl border border-amber-200 text-xs text-amber-950 font-medium mb-3"
                >
                  <p className="font-bold text-rose-700 flex items-center gap-1 mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-300" />
                    Rahat's Secret Pick Revealed:
                  </p>
                  <p>{currentWyr.rahatChoiceHint}</p>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-end">
              <button
                onClick={nextWyr}
                className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Next Question</span>
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* CUTE QUESTIONS */}
        {activeGame === 'questions' && (
          <div className="flex flex-col justify-between h-full">
            <div className="bg-gradient-to-tr from-pink-50 to-rose-50 p-4 rounded-2xl border border-rose-200 mb-3">
              <div className="flex items-center gap-1.5 text-xs font-bold text-pink-700 mb-1">
                <HelpCircle className="w-4 h-4" />
                <span>Question for Antora:</span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-rose-950 font-serif leading-snug mb-3">
                "{currentQ.question}"
              </p>

              {currentQ.options && currentQ.options.length > 0 && (
                <div className="grid grid-cols-3 gap-1.5 mb-3">
                  {currentQ.options.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => {
                        sounds.playSuccess();
                        setShowRahatAnswer(true);
                      }}
                      className="py-2 px-2 bg-white/90 hover:bg-rose-100 border border-rose-200 text-rose-900 font-bold text-xs rounded-xl shadow-2xs transition-all active:scale-95 cursor-pointer text-center"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              )}

              <button
                onClick={() => {
                  sounds.playClick();
                  setShowRahatAnswer(!showRahatAnswer);
                }}
                className="text-xs font-bold text-rose-600 hover:text-rose-800 underline flex items-center gap-1"
              >
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                {showRahatAnswer ? "Hide Rahat's thought" : "See what Rahat says 💕"}
              </button>

              <AnimatePresence>
                {showRahatAnswer && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 pt-2 border-t border-rose-200 text-xs italic text-rose-900 font-medium"
                  >
                    {currentQ.context}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div className="flex justify-end">
              <button
                onClick={nextQ}
                className="px-3.5 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Next Cute Question</span>
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* LOVE CHALLENGES */}
        {activeGame === 'challenges' && (
          <div>
            <div className="bg-gradient-to-r from-amber-50 to-pink-50 p-4 rounded-2xl border border-amber-200 mb-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-bold text-amber-900 flex items-center gap-1">
                  <Trophy className="w-4 h-4 text-amber-500" />
                  {currentCh.title}
                </span>

                {completedChallenges.includes(currentCh.id) && (
                  <span className="text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-green-600" /> Completed!
                  </span>
                )}
              </div>

              <p className="text-xs sm:text-sm font-bold text-rose-950 font-sans mb-2">
                {currentCh.task}
              </p>
              <p className="text-[11px] font-semibold text-rose-700/80 italic">
                {currentCh.reward}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => completeChallenge(currentCh.id)}
                className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-2xs transition-colors flex items-center gap-1 cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" /> Mark Done!
              </button>

              <button
                onClick={nextCh}
                className="px-3 py-1.5 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
              >
                <span>Next Challenge</span>
                <RefreshCw className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
