import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Home, Volume2, VolumeX } from 'lucide-react';
import type { CelebrationPhase, MemoryAnswers } from '../types';
import {
  ComedyArchivePage,
  DedicationPage,
  EchoFunnyPage,
  EchoHappiestPage,
  EchoLessonPage,
  EchoWordPage,
  QuestionFunnyPage,
  QuestionHappiestPage,
  QuestionLessonPage,
  QuestionWordPage,
  TimeCapsulePage,
  Welcome2027Page,
} from './BookPages';

interface MemoryBookProps {
  answers: MemoryAnswers;
  onUpdateAnswer: <K extends keyof MemoryAnswers>(key: K, value: MemoryAnswers[K]) => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBackToCover: () => void;
  onRestart: () => void;
  celebrationPhase: CelebrationPhase;
  onCelebrate: () => void;
  onShare: () => void;
  shareCopied: boolean;
  onPageChange?: (pageIndex: number) => void;
  onFlipSound: () => void;
}

const TOTAL_PAGES = 6; // indices 0..5

const STEP_LABELS = [
  'Happiest Moment',
  'Funny Memories',
  'A Little Lesson',
  'One Word',
  'Comedy Archive',
  'Welcome 2027',
];

export function MemoryBook({
  answers,
  onUpdateAnswer,
  soundEnabled,
  onToggleSound,
  onBackToCover,
  onRestart,
  celebrationPhase,
  onCelebrate,
  onShare,
  shareCopied,
  onPageChange,
  onFlipSound,
}: MemoryBookProps) {
  const [spread, setSpread] = useState(0);
  const [turningLeaf, setTurningLeaf] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 920 : true
  );
  const [hasSwipedHint, setHasSwipedHint] = useState(false);

  const flipTimerRef = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const startedInInput = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 920px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    onPageChange?.(spread);
  }, [spread, onPageChange]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
    };
  }, []);

  const triggerTurn = useCallback(
    (nextSpread: number) => {
      if (nextSpread < 0 || nextSpread >= TOTAL_PAGES || nextSpread === spread) return;

      const activeLeaf = nextSpread > spread ? spread : spread - 1;
      setTurningLeaf(activeLeaf);
      setSpread(nextSpread);
      setHasSwipedHint(true);
      if (soundEnabled) onFlipSound();

      if (flipTimerRef.current) window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = window.setTimeout(() => {
        setTurningLeaf(null);
      }, isDesktop ? 940 : 720);
    },
    [spread, soundEnabled, onFlipSound, isDesktop]
  );

  const goNext = useCallback(() => {
    if (spread < TOTAL_PAGES - 1) triggerTurn(spread + 1);
  }, [spread, triggerTurn]);

  const goPrev = useCallback(() => {
    if (spread > 0) triggerTurn(spread - 1);
  }, [spread, triggerTurn]);

  // Keyboard navigation (skip when typing inside textarea/input)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'TEXTAREA' ||
          target.tagName === 'INPUT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev]);

  // Touch swipe handlers for mobile single-page book
  const handleTouchStart = (e: React.TouchEvent) => {
    const target = e.target as HTMLElement | null;
    startedInInput.current = Boolean(
      target && (target.tagName === 'TEXTAREA' || target.tagName === 'INPUT')
    );
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (startedInInput.current || touchStartX.current === null || touchStartY.current === null) {
      return;
    }
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    touchStartX.current = null;
    touchStartY.current = null;

    if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const leaves = [
    {
      id: 0,
      front: (
        <QuestionHappiestPage
          value={answers.happiestMoment}
          onChange={(v) => onUpdateAnswer('happiestMoment', v)}
          onSkip={goNext}
        />
      ),
      back: <EchoHappiestPage answers={answers} />,
    },
    {
      id: 1,
      front: (
        <QuestionFunnyPage
          value={answers.funniestMemory}
          onChange={(v) => onUpdateAnswer('funniestMemory', v)}
          onSkip={goNext}
        />
      ),
      back: <EchoFunnyPage answers={answers} />,
    },
    {
      id: 2,
      front: (
        <QuestionLessonPage
          value={answers.lesson}
          onChange={(v) => onUpdateAnswer('lesson', v)}
          onSkip={goNext}
        />
      ),
      back: <EchoLessonPage answers={answers} />,
    },
    {
      id: 3,
      front: (
        <QuestionWordPage
          value={answers.yearWord}
          onChange={(v) => onUpdateAnswer('yearWord', v)}
          onSkip={goNext}
        />
      ),
      back: <EchoWordPage answers={answers} />,
    },
    {
      id: 4,
      front: <ComedyArchivePage />,
      back: <TimeCapsulePage answers={answers} />,
    },
  ];

  const mobilePages = [
    <QuestionHappiestPage
      key="m0"
      value={answers.happiestMoment}
      onChange={(v) => onUpdateAnswer('happiestMoment', v)}
      onSkip={goNext}
      compact
    />,
    <QuestionFunnyPage
      key="m1"
      value={answers.funniestMemory}
      onChange={(v) => onUpdateAnswer('funniestMemory', v)}
      onSkip={goNext}
      compact
    />,
    <QuestionLessonPage
      key="m2"
      value={answers.lesson}
      onChange={(v) => onUpdateAnswer('lesson', v)}
      onSkip={goNext}
      compact
    />,
    <QuestionWordPage
      key="m3"
      value={answers.yearWord}
      onChange={(v) => onUpdateAnswer('yearWord', v)}
      onSkip={goNext}
      compact
    />,
    <ComedyArchivePage key="m4" compact />,
    <Welcome2027Page
      key="m5"
      answers={answers}
      celebrationPhase={celebrationPhase}
      onCelebrate={onCelebrate}
      onShare={onShare}
      onRestart={onRestart}
      shareCopied={shareCopied}
      compact
    />,
  ];

  const progressPct = ((spread + 1) / TOTAL_PAGES) * 100;

  return (
    <div className="relative z-10 min-h-[100dvh] w-full flex flex-col px-3 sm:px-6 lg:px-8 py-4 sm:py-5">
      {/* Minimal clean top bar */}
      <header className="w-full max-w-[1060px] mx-auto flex items-center justify-between gap-4 pb-3 sm:pb-4">
        <button
          type="button"
          onClick={onBackToCover}
          className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-sans text-[#F5EFDF]/85 hover:text-[#D9B879] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Home className="w-4 h-4 shrink-0" />
          <span className="font-display tracking-wide text-sm sm:text-base">
            Bye Bye 2026
          </span>
        </button>

        {/* Quiet progress caption (unboxed text, zero pills) */}
        <div className="hidden sm:flex items-center gap-2 text-xs font-sans text-[#D9B879]/90 tracking-wide whitespace-nowrap">
          <span className="tabular-nums">
            Page {spread + 1} of {TOTAL_PAGES}
          </span>
          <span aria-hidden="true" className="text-[#8A7355]">
            ·
          </span>
          <span className="text-[#F5EFDF]/75">{STEP_LABELS[spread]}</span>
        </div>

        <button
          type="button"
          onClick={onToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          className="min-h-[44px] min-w-[44px] px-2.5 inline-flex items-center justify-center gap-1.5 text-xs font-sans text-[#F5EFDF]/80 hover:text-[#D9B879] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {soundEnabled ? (
            <>
              <Volume2 className="w-4 h-4" />
              <span className="hidden sm:inline">Sound on</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4" />
              <span className="hidden sm:inline">Sound off</span>
            </>
          )}
        </button>
      </header>

      {/* Main Centered Physical Book Stage */}
      <main className="flex-1 w-full flex flex-col items-center justify-center py-1 sm:py-2">
        {isDesktop ? (
          /* ================= DESKTOP TWO-PAGE 3D OPEN BOOK ================= */
          <div className="book-stage-3d w-full max-w-[980px] mx-auto px-2">
            <div className="relative book-cover-frame rounded-[10px] p-3.5 lg:p-4">
              {/* Antique gold corner accents on hardcover */}
              <span aria-hidden="true" className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-t border-l border-[#D9B879]/55" />
              <span aria-hidden="true" className="absolute top-1.5 right-1.5 w-3.5 h-3.5 border-t border-r border-[#D9B879]/55" />
              <span aria-hidden="true" className="absolute bottom-1.5 left-1.5 w-3.5 h-3.5 border-b border-l border-[#D9B879]/55" />
              <span aria-hidden="true" className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-b border-r border-[#D9B879]/55" />

              {/* Hanging gold satin ribbon bookmark */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-7 left-1/2 -translate-x-1/2 w-4 h-8 bg-gradient-to-b from-[#A68240] via-[#D9B879] to-[#B89049] shadow-lg"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 76%, 0 100%)',
                }}
              />

              {/* Stacked page-thickness rims */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 left-2 w-2.5 rounded-l-[2px] page-stack-left shadow-inner"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-4 bottom-4 right-2 w-2.5 rounded-r-[2px] page-stack-right shadow-inner"
              />

              {/* Inner open spread container */}
              <div className="relative w-full h-[540px] lg:h-[575px] book-spread-3d rounded-[3px] shadow-[inset_0_0_24px_rgba(0,0,0,0.35)]">
                {/* Base Left Page (Fixed Inside Front Cover) */}
                <div
                  className="absolute inset-y-0 left-0 w-1/2 paper-surface-alt rounded-l-[4px] overflow-hidden"
                  style={{
                    zIndex: 1,
                    pointerEvents: spread === 0 ? 'auto' : 'none',
                  }}
                >
                  <DedicationPage />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-14 gutter-shadow-left"
                  />
                </div>

                {/* Base Right Page (Fixed Inside Back Cover — Final 2027 Page) */}
                <div
                  className="absolute inset-y-0 right-0 w-1/2 paper-surface rounded-r-[4px] overflow-hidden"
                  style={{
                    zIndex: 1,
                    pointerEvents: spread === TOTAL_PAGES - 1 ? 'auto' : 'none',
                  }}
                >
                  <Welcome2027Page
                    answers={answers}
                    celebrationPhase={celebrationPhase}
                    onCelebrate={onCelebrate}
                    onShare={onShare}
                    onRestart={onRestart}
                    shareCopied={shareCopied}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-14 gutter-shadow-right"
                  />
                </div>

                {/* 5 Turnable Double-Sided 3D Leaves */}
                {leaves.map((leaf, i) => {
                  const isTurned = i < spread;
                  const isTurning = turningLeaf === i;
                  const zIndex = isTurning ? 40 : isTurned ? 10 + i : 20 - i;
                  const frontInteractive = !isTurned && i === spread;
                  const backInteractive = isTurned && i === spread - 1;

                  return (
                    <div
                      key={leaf.id}
                      className="book-leaf absolute inset-y-0 left-1/2 w-1/2"
                      style={{
                        transform: isTurned ? 'rotateY(-180deg)' : 'rotateY(0deg)',
                        zIndex,
                        pointerEvents: 'none',
                      }}
                    >
                      {/* Front face (visible on right stack before turning) */}
                      <div
                        className="book-leaf-face absolute inset-0 paper-surface rounded-r-[4px] overflow-hidden shadow-[2px_0_12px_rgba(0,0,0,0.08)]"
                        style={{ pointerEvents: frontInteractive ? 'auto' : 'none' }}
                      >
                        {leaf.front}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-12 gutter-shadow-right"
                        />
                        {/* Dynamic curl lighting shade when leaf is mid-turn */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 leaf-curl-shade-front"
                          style={{ opacity: isTurning ? 0.9 : 0 }}
                        />
                      </div>

                      {/* Back face (visible on left stack after turning) */}
                      <div
                        className="book-leaf-face book-leaf-back absolute inset-0 paper-surface-alt rounded-l-[4px] overflow-hidden shadow-[-2px_0_12px_rgba(0,0,0,0.08)]"
                        style={{ pointerEvents: backInteractive ? 'auto' : 'none' }}
                      >
                        {leaf.back}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 right-0 w-12 gutter-shadow-left"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 leaf-curl-shade-back"
                          style={{ opacity: isTurning ? 0.9 : 0 }}
                        />
                      </div>
                    </div>
                  );
                })}

                {/* Physical center binding seam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[5px] z-50 bg-gradient-to-r from-[#241B12]/35 via-[#0F0B07]/45 to-[#241B12]/30"
                />
              </div>
            </div>
          </div>
        ) : (
          /* ================= MOBILE / TABLET SINGLE-PAGE 3D BOOK ================= */
          <div
            className="mobile-book-stage w-full max-w-[460px] mx-auto"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="relative book-cover-frame rounded-[9px] p-2.5 sm:p-3 pl-3.5 sm:pl-4">
              {/* Left spine stitched detail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-2 left-1 w-[6px] rounded-l-[4px] bg-gradient-to-r from-[#0C121D] via-[#26364F] to-[#0E1522] border-r border-[#D9B879]/30"
              />
              {/* Right fanned paper edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 bottom-3 right-1 w-2 rounded-r-[2px] page-stack-right"
              />

              <div className="relative w-full h-[min(560px,calc(100dvh-215px))] min-h-[430px] rounded-[3px] overflow-visible">
                {mobilePages.map((pageContent, idx) => {
                  const isPast = idx < spread;
                  const isCurrent = idx === spread;
                  const isTurning = turningLeaf === idx;
                  const zIndex = isTurning ? 40 : isPast ? 5 + idx : 30 - idx;

                  return (
                    <div
                      key={idx}
                      className="mobile-leaf absolute inset-0 paper-surface rounded-[3px] overflow-y-auto paper-scroll shadow-[4px_8px_22px_rgba(0,0,0,0.22)]"
                      style={{
                        transform: isPast ? 'rotateY(-112deg)' : 'rotateY(0deg)',
                        opacity: isPast ? 0 : 1,
                        zIndex,
                        pointerEvents: isCurrent ? 'auto' : 'none',
                      }}
                    >
                      <div className="min-h-full flex flex-col relative">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-y-0 left-0 w-7 gutter-shadow-right"
                        />
                        {pageContent}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 leaf-curl-shade-front"
                          style={{ opacity: isTurning ? 0.65 : 0 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Navigation & Progress Controls */}
        <nav
          aria-label="Memory book navigation"
          className="mt-6 sm:mt-8 w-full max-w-[980px] flex flex-col items-center gap-3.5"
        >
          {/* Thin hairline editorial reading progress track */}
          <div className="w-full max-w-[360px] flex items-center gap-3">
            <span className="text-[11px] font-sans text-[#D9B879] tabular-nums shrink-0 sm:hidden">
              {spread + 1}/{TOTAL_PAGES}
            </span>
            <div className="relative h-[2px] flex-1 bg-[#F5EFDF]/18 overflow-hidden rounded-full">
              <div
                className="h-full bg-gradient-to-r from-[#D9B879] to-[#F3DEA9] transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="hidden sm:inline text-[11px] font-sans text-[#F5EFDF]/60 tabular-nums shrink-0">
              {Math.round(progressPct)}%
            </span>
          </div>

          <div className="w-full max-w-[460px] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={goPrev}
              disabled={spread === 0}
              className="min-h-[46px] flex-1 sm:flex-none sm:min-w-[146px] px-5 py-2.5 rounded-[3px] border border-[#D9B879]/40 bg-[#101B2B]/75 backdrop-blur-sm text-[#F5EFDF] font-sans text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-2 transition-all hover:bg-[#192A42] hover:border-[#D9B879]/75 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              <ChevronLeft className="w-4 h-4 shrink-0" />
              <span>Previous</span>
            </button>

            <span className="hidden md:flex items-center gap-1.5" aria-hidden="true">
              {Array.from({ length: TOTAL_PAGES }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => triggerTurn(i)}
                  aria-label={`Jump to page ${i + 1}: ${STEP_LABELS[i]}`}
                  className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                    i === spread
                      ? 'w-6 bg-[#D9B879]'
                      : i < spread
                      ? 'w-2 bg-[#D9B879]/55 hover:bg-[#D9B879]/85'
                      : 'w-2 bg-[#F5EFDF]/25 hover:bg-[#F5EFDF]/50'
                  }`}
                />
              ))}
            </span>

            {spread < TOTAL_PAGES - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="btn-gold min-h-[46px] flex-1 sm:flex-none sm:min-w-[146px] px-5 py-2.5 rounded-[3px] font-sans text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
              >
                <span>{spread === 4 ? 'Welcome 2027' : 'Next Page'}</span>
                <ChevronRight className="w-4 h-4 shrink-0" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onCelebrate}
                className="btn-gold min-h-[46px] flex-1 sm:flex-none sm:min-w-[146px] px-5 py-2.5 rounded-[3px] font-sans text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
              >
                <span>{celebrationPhase === 'idle' ? 'Celebrate' : 'More Fireworks'}</span>
              </button>
            )}
          </div>

          {!isDesktop && !hasSwipedHint && spread === 0 && (
            <p className="text-[11px] font-hand text-base text-[#F5EFDF]/60">
              Tip: tap Next or swipe left to turn the page
            </p>
          )}
        </nav>
      </main>
    </div>
  );
}
