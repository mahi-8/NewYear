/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { AmbientCanvas } from './components/AmbientCanvas';
import { OpeningScreen } from './components/OpeningScreen';
import { MemoryBook } from './components/MemoryBook';
import { FloatingCelebrationStickers } from './components/FloatingCelebrationStickers';
import {
  EMPTY_ANSWERS,
  type AppView,
  type CelebrationPhase,
  type MemoryAnswers,
} from './types';
import { playFireworkSound, playPageTurnSound } from './utils/sound';

const STORAGE_KEY = 'bye-bye-2026-memory-book-v1';

function loadSavedAnswers(): MemoryAnswers {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_ANSWERS;
    const parsed = JSON.parse(raw) as Partial<MemoryAnswers>;
    return {
      happiestMoment: typeof parsed.happiestMoment === 'string' ? parsed.happiestMoment : '',
      funniestMemory: typeof parsed.funniestMemory === 'string' ? parsed.funniestMemory : '',
      lesson: typeof parsed.lesson === 'string' ? parsed.lesson : '',
      yearWord: typeof parsed.yearWord === 'string' ? parsed.yearWord : '',
    };
  } catch {
    return EMPTY_ANSWERS;
  }
}

export default function App() {
  const [view, setView] = useState<AppView>('opening');
  const [answers, setAnswers] = useState<MemoryAnswers>(loadSavedAnswers);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [celebrationPhase, setCelebrationPhase] = useState<CelebrationPhase>('idle');
  const [celebrateBurstId, setCelebrateBurstId] = useState(0);
  const [shareCopied, setShareCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const phaseTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  // Persist visitor answers purely in localStorage (never uploaded)
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota / privacy mode issues
    }
  }, [answers]);

  useEffect(() => {
    return () => {
      if (phaseTimerRef.current) window.clearTimeout(phaseTimerRef.current);
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMessage(null), 2800);
  }, []);

  const hasSavedDraft = Boolean(
    answers.happiestMoment.trim() ||
      answers.funniestMemory.trim() ||
      answers.lesson ||
      answers.yearWord
  );

  const handleUpdateAnswer = useCallback(
    <K extends keyof MemoryAnswers>(key: K, value: MemoryAnswers[K]) => {
      setAnswers((prev) => ({ ...prev, [key]: value }));
    },
    []
  );

  const handleOpenBook = useCallback(() => {
    if (soundEnabled) playPageTurnSound();
    setView('book');
  }, [soundEnabled]);

  const handleBackToCover = useCallback(() => {
    setView('opening');
  }, []);

  const handleCelebrate = useCallback(() => {
    setCelebrateBurstId((id) => id + 1);
    setCelebrationPhase('celebrating');
    if (soundEnabled) playFireworkSound();

    if (phaseTimerRef.current) window.clearTimeout(phaseTimerRef.current);
    phaseTimerRef.current = window.setTimeout(() => {
      setCelebrationPhase('complete');
    }, 2600);
  }, [soundEnabled]);

  const handleShare = useCallback(async () => {
    const lines = [
      'Bye Bye 2026 · Welcome 2027',
      answers.yearWord ? `My word for 2026: ${answers.yearWord}` : '',
      answers.happiestMoment.trim()
        ? `Happiest moment: "${answers.happiestMoment.trim()}"`
        : '',
      answers.lesson ? `What 2026 taught me: ${answers.lesson}` : '',
      "Here's to new beginnings, unexpected adventures, and beautiful little moments. Happy New Year 2027!",
    ].filter(Boolean);

    const shareText = lines.join('\n');

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Bye Bye 2026 · Welcome 2027',
          text: shareText,
        });
        return;
      } catch {
        // User cancelled or share unavailable; fall back to clipboard below
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setShareCopied(true);
      showToast('Your New Year wishes are copied and ready to share.');
      window.setTimeout(() => setShareCopied(false), 2600);
    } catch {
      showToast('Happy New Year 2027! Copy your wishes anytime.');
    }
  }, [answers, showToast]);

  const handleRestart = useCallback(() => {
    setAnswers(EMPTY_ANSWERS);
    setCelebrationPhase('idle');
    setCurrentPage(0);
    setShareCopied(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage removal errors
    }
    setView('opening');
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) playPageTurnSound();
      return next;
    });
  }, []);

  const canvasMode =
    view === 'opening' ? 'opening' : currentPage === 5 ? 'finale' : 'book';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] w-full overflow-x-hidden">
        {/* Continuous animated golden particles, twinkling stars & fireworks */}
        <AmbientCanvas mode={canvasMode} celebrateBurstId={celebrateBurstId} />

        {/* Subtle warm ambient screen flash glow when fireworks launch */}
        <AnimatePresence>
          {celebrationPhase === 'celebrating' && (
            <motion.div
              key={celebrateBurstId}
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.22, 0.08, 0.16, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 2.2, ease: 'easeOut' }}
              className="fixed inset-0 z-[1] pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 25%, rgba(247,225,168,0.45) 0%, rgba(217,166,160,0.18) 42%, transparent 74%)',
              }}
            />
          )}
        </AnimatePresence>

        {/* Custom illustrated SVG stickers gently floating in during 2027 celebration */}
        <FloatingCelebrationStickers
          active={view === 'book' && currentPage === 5 && celebrationPhase !== 'idle'}
          burstKey={celebrateBurstId}
        />

        {/* View transitions: Cinematic Opening -> Open 3D Memory Book */}
        <AnimatePresence mode="wait">
          {view === 'opening' ? (
            <motion.div
              key="opening"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <OpeningScreen
                onOpenBook={handleOpenBook}
                soundEnabled={soundEnabled}
                onToggleSound={handleToggleSound}
                hasSavedDraft={hasSavedDraft}
              />
            </motion.div>
          ) : (
            <motion.div
              key="book"
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10"
            >
              <MemoryBook
                answers={answers}
                onUpdateAnswer={handleUpdateAnswer}
                soundEnabled={soundEnabled}
                onToggleSound={handleToggleSound}
                onBackToCover={handleBackToCover}
                onRestart={handleRestart}
                celebrationPhase={celebrationPhase}
                onCelebrate={handleCelebrate}
                onShare={handleShare}
                shareCopied={shareCopied}
                onPageChange={setCurrentPage}
                onFlipSound={playPageTurnSound}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Accessible inline toast notification */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.25 }}
              className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-[4px] bg-[#162235]/95 border border-[#D9B879]/55 text-[#F5EFDF] font-sans text-xs sm:text-sm shadow-2xl whitespace-nowrap max-w-[calc(100vw-2rem)] truncate"
            >
              {toastMessage}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
