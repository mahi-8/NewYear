import { motion } from 'framer-motion';
import { BookOpen, Volume2, VolumeX } from 'lucide-react';
import {
  GoldStarSticker,
  MiniEnvelopeSticker,
  PinkHeartSticker,
  SparkleBurstSticker,
  StickyNote,
  VintageStampSticker,
} from './ScrapbookStickers';

interface OpeningScreenProps {
  onOpenBook: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  hasSavedDraft: boolean;
}

export function OpeningScreen({
  onOpenBook,
  soundEnabled,
  onToggleSound,
  hasSavedDraft,
}: OpeningScreenProps) {
  return (
    <div className="relative z-10 min-h-[100dvh] w-full flex flex-col justify-between px-5 sm:px-8 lg:px-12 py-5 overflow-hidden">
      {/* Subtle top ambient controls */}
      <header className="w-full max-w-[1320px] mx-auto flex items-center justify-between gap-4">
        <span className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#D9B879]/85 whitespace-nowrap">
          Year-End Keepsake · 2026 / 2027
        </span>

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

      {/* Atmospheric glowing horizon radial washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(217,184,121,0.14) 0%, rgba(16,27,43,0) 48%), radial-gradient(circle at 22% 72%, rgba(217,166,160,0.09) 0%, transparent 40%), radial-gradient(circle at 78% 28%, rgba(217,184,121,0.1) 0%, transparent 38%)',
        }}
      />

      {/* Desktop floating handwritten sticky notes & custom illustrated stickers */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 max-w-[1380px] mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, x: -28, rotate: -9 }}
          animate={{ opacity: 1, x: 0, rotate: -6 }}
          transition={{ duration: 0.9, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="absolute left-8 xl:left-14 top-[24%] w-[185px] animate-float-slow"
          style={{ ['--tilt' as string]: '-6deg' }}
        >
          <StickyNote variant="cream" tapeVariant="rose">
            <p className="font-hand text-[22px] leading-tight text-[#33271E]">
              Thank you, 2026, for the unexpected plot twists.
            </p>
          </StickyNote>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 28, rotate: 9 }}
          animate={{ opacity: 1, x: 0, rotate: 5 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="absolute right-8 xl:right-14 top-[26%] w-[185px] animate-float-slow"
          style={{ ['--tilt' as string]: '5deg', animationDelay: '1.8s' }}
        >
          <StickyNote variant="rose" tapeVariant="gold">
            <p className="font-hand text-[22px] leading-tight text-[#3A2320]">
              Here’s to quieter mornings & braver leaps.
            </p>
          </StickyNote>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.85 }}
          className="absolute left-16 bottom-[16%] w-[168px] animate-float-slow"
          style={{ ['--tilt' as string]: '3deg', animationDelay: '3.1s' }}
        >
          <StickyNote variant="gold" tapeVariant="sage">
            <p className="font-hand text-[21px] leading-tight text-[#2E2212]">
              Don’t forget how far you came this year.
            </p>
          </StickyNote>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.65 }}
          className="absolute right-20 bottom-[18%] flex flex-col items-end gap-2"
        >
          <VintageStampSticker year="2027" label="NEW CHAPTER" size={92} className="rotate-6" />
          <MiniEnvelopeSticker size={74} className="-rotate-12 -mt-3 mr-10" />
        </motion.div>

        <GoldStarSticker size={48} className="absolute left-[18%] top-[16%] -rotate-12" />
        <SparkleBurstSticker size={42} className="absolute right-[21%] top-[15%] rotate-12" />
        <PinkHeartSticker size={40} className="absolute left-[23%] bottom-[26%] -rotate-6" />
      </div>

      {/* Main Cinematic Center Hero Typography */}
      <main className="relative flex-1 flex flex-col items-center justify-center text-center max-w-[780px] mx-auto py-8 sm:py-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3 mb-4 sm:mb-5"
        >
          <span aria-hidden="true" className="w-8 sm:w-12 h-px bg-gradient-to-r from-transparent to-[#D9B879]/80" />
          <span className="font-hand text-xl sm:text-2xl text-[#D9B879] tracking-wide">
            December 31, 2026
          </span>
          <span aria-hidden="true" className="w-8 sm:w-12 h-px bg-gradient-to-l from-transparent to-[#D9B879]/80" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center"
        >
          <span className="font-display font-medium tracking-[0.14em] text-[#F5EFDF] heading-hero-bye uppercase">
            Bye Bye
          </span>
          <span className="font-display font-bold tracking-[0.04em] heading-hero-year text-gold-foil drop-shadow-[0_14px_34px_rgba(217,184,121,0.28)] tabular-nums mt-1">
            2026
          </span>
          <span className="mt-3 sm:mt-4 font-display font-normal tracking-[0.28em] text-[#D9A6A0] text-[clamp(1.05rem,2.6vw,1.65rem)] uppercase">
            Welcome 2027
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 sm:mt-7 font-sans text-[15px] sm:text-lg leading-relaxed text-[#F5EFDF]/82 max-w-[460px] text-balance"
        >
          A little book of memories, little laughs and fresh beginnings.
        </motion.p>

        {/* Primary Gold CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 sm:mt-10 flex flex-col items-center gap-3 w-full"
        >
          <button
            type="button"
            onClick={onOpenBook}
            className="btn-gold min-h-[54px] px-8 sm:px-10 py-3.5 rounded-[3px] font-sans text-xs sm:text-[13px] font-bold tracking-[0.18em] uppercase inline-flex items-center justify-center gap-2.5 cursor-pointer whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Open Your Memory Book</span>
          </button>

          <p className="text-xs font-sans text-[#F5EFDF]/55 tracking-wide">
            {hasSavedDraft
              ? 'Your saved memories are waiting inside · stays in your browser'
              : 'Takes about 1–2 minutes · no sign-up required'}
          </p>
        </motion.div>

        {/* Compact mobile sticky-note accents below CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.58 }}
          className="mt-9 flex lg:hidden items-center justify-center gap-3 sm:gap-5 w-full max-w-[420px]"
        >
          <StickyNote variant="cream" tapeVariant="rose" className="-rotate-2 w-[48%] text-left py-2.5 px-3">
            <p className="font-hand text-[17px] leading-tight text-[#33271E]">
              Keep the good moments close.
            </p>
          </StickyNote>
          <StickyNote variant="gold" tapeVariant="sage" className="rotate-2 w-[48%] text-left py-2.5 px-3">
            <p className="font-hand text-[17px] leading-tight text-[#2E2212]">
              Ready for a gentler 2027.
            </p>
          </StickyNote>
        </motion.div>
      </main>

      {/* Quiet editorial footer */}
      <footer className="w-full max-w-[1320px] mx-auto flex items-center justify-center text-[11px] font-sans text-[#F5EFDF]/45 tracking-[0.12em]">
        <span>Private browser-only keepsake · Midnight Edition</span>
      </footer>
    </div>
  );
}
