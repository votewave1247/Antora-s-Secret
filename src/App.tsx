import { useState } from 'react';
import { AppStep } from './types';
import { FloatingHearts } from './components/FloatingHearts';
import { Header } from './components/Header';
import { PasswordScreen } from './components/PasswordScreen';
import { CameraScreen } from './components/CameraScreen';
import { Dashboard } from './components/Dashboard';
import { LoveNotesModal } from './components/LoveNotesModal';
import { ErrorBoundary } from './components/ErrorBoundary';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [unlocked, setUnlocked] = useState(false);
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.PASSWORD);
  const [userPhotoUrl, setUserPhotoUrl] = useState<string | null>(null);
  const [loveNoteOpen, setLoveNoteOpen] = useState(false);

  // Handle password unlock
  const handlePasswordSuccess = () => {
    setUnlocked(true);
    setCurrentStep(AppStep.CAMERA);
  };

  // Handle camera photo capture
  const handlePhotoCaptured = (photoUrl: string) => {
    setUserPhotoUrl(photoUrl);
    setCurrentStep(AppStep.HOME);
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gradient-to-b from-rose-100 via-pink-50 to-rose-100 text-rose-950 font-sans relative overflow-x-hidden selection:bg-rose-200">
        {/* Cozy Floating Hearts Ambient Layer */}
        <FloatingHearts />

        {/* App Header */}
        <Header
          currentStep={currentStep}
          onSelectStep={setCurrentStep}
          unlocked={unlocked}
          onOpenLoveNote={() => setLoveNoteOpen(true)}
        />

        {/* Main View Container */}
        <main className="relative z-10 py-2">
          <AnimatePresence mode="wait">
            {!unlocked || currentStep === AppStep.PASSWORD ? (
              <motion.div
                key="password-step"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <PasswordScreen onSuccess={handlePasswordSuccess} />
              </motion.div>
            ) : currentStep === AppStep.CAMERA ? (
              <motion.div
                key="camera-step"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <CameraScreen onPhotoCaptured={handlePhotoCaptured} />
              </motion.div>
            ) : (
              <motion.div
                key="dashboard-step"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Dashboard
                  userPhotoUrl={
                    userPhotoUrl ||
                    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'
                  }
                  onRetakePhoto={() => setCurrentStep(AppStep.CAMERA)}
                  onOpenLoveNote={() => setLoveNoteOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Cozy Love Note Popup Modal */}
        <LoveNotesModal isOpen={loveNoteOpen} onClose={() => setLoveNoteOpen(false)} />
      </div>
    </ErrorBoundary>
  );
}
