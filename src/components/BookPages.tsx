import { Check, RotateCcw, Share2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import {
  COMEDY_JOKES,
  LESSON_OPTIONS,
  YEAR_WORD_OPTIONS,
  type CelebrationPhase,
  type MemoryAnswers,
} from '../types';
import {
  BuntingBannerSticker,
  FireworkDoodleSticker,
  GoldStarSticker,
  InkStampBadge,
  MiniEnvelopeSticker,
  PaperClipSticker,
  PinkHeartSticker,
  PressedFlowerSticker,
  RibbonBowSticker,
  SmileyDoodleSticker,
  SparkleBurstSticker,
  StickyNote,
  VintageStampSticker,
  WashiTape,
} from './ScrapbookStickers';

interface PageFooterMetaProps {
  pageNumber: string;
  chapter: string;
  align?: 'left' | 'right';
}

function PageFooterMeta({ pageNumber, chapter, align = 'right' }: PageFooterMetaProps) {
  return (
    <div
      className={`mt-auto pt-3 flex items-center gap-2 text-[11px] font-sans tracking-[0.16em] uppercase text-[#8A7355]/85 border-t border-[#8A7355]/18 ${
        align === 'right' ? 'justify-between' : 'justify-between flex-row-reverse'
      }`}
    >
      <span className="truncate">{chapter}</span>
      <span className="tabular-nums shrink-0 font-medium">{pageNumber}</span>
    </div>
  );
}

/* ---------------- LEFT DEDICATION PAGE (Spread 0 Left) ---------------- */
export function DedicationPage() {
  return (
    <div className="relative flex flex-col h-full px-6 py-7 sm:px-8 sm:py-8">
      <VintageStampSticker
        year="2026"
        label="KEEPSAKE"
        size={82}
        className="absolute top-6 right-6 rotate-6"
      />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Ex Libris · Private Edition
      </div>

      <div className="mt-5 max-w-[260px]">
        <h2 className="font-display text-3xl font-semibold text-[#27201A] leading-tight">
          A Quiet Look Back
        </h2>
        <p className="mt-2 font-sans text-sm leading-relaxed text-[#5A4B3C]">
          Before midnight turns the page, take two unhurried minutes to keep the moments that mattered.
        </p>
      </div>

      <div className="mt-6 relative max-w-[250px] self-start">
        <StickyNote variant="cream" tapeVariant="rose" className="-rotate-2">
          <p className="font-hand text-xl leading-snug text-[#3A2E23]">
            “No perfect answers needed — just honest little memories.”
          </p>
        </StickyNote>
      </div>

      <div className="mt-auto mb-5 flex items-end justify-between gap-4">
        <div className="flex flex-col gap-1.5 text-xs text-[#6B5742] font-sans">
          <span className="text-[10px] uppercase tracking-[0.18em] text-[#8A7355]">
            Inside This Book
          </span>
          <span>01 · Happiest moment</span>
          <span>02 · Funniest laugh</span>
          <span>03 · A little lesson</span>
          <span>04 · One word for 2026</span>
          <span>05 · Comedy archive & 2027</span>
        </div>
        <MiniEnvelopeSticker size={78} className="rotate-6 shrink-0" />
      </div>

      <PageFooterMeta pageNumber="i" chapter="Prologue" align="left" />
    </div>
  );
}

/* ---------------- PAGE 1 — HAPPIEST MOMENT ---------------- */
export function QuestionHappiestPage({
  value,
  onChange,
  onSkip,
  compact = false,
}: {
  value: string;
  onChange: (val: string) => void;
  onSkip: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`relative flex flex-col h-full ${compact ? 'px-5 py-6' : 'px-7 py-8'}`}>
      <WashiTape variant="gold" className="absolute -top-2 left-8 -rotate-3 w-20" />
      <GoldStarSticker
        size={compact ? 36 : 46}
        className={`absolute ${compact ? 'top-4 right-4' : 'top-6 right-6'} rotate-12`}
      />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Chapter 01 · Joy
      </div>

      <h2 className="mt-2 font-display heading-page-title font-semibold text-[#27201A] pr-10 text-balance">
        What was your happiest moment of 2026?
      </h2>

      <p className="mt-2 font-hand text-xl text-[#8A7355] leading-snug">
        Big milestone or tiny Tuesday coffee — both count.
      </p>

      <div className="mt-5 relative flex-1 flex flex-col min-h-[168px]">
        <label htmlFor={compact ? 'q1-mobile' : 'q1-desktop'} className="sr-only">
          What was your happiest moment of 2026?
        </label>
        <textarea
          id={compact ? 'q1-mobile' : 'q1-desktop'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Write it like a note to your future self..."
          maxLength={280}
          className="w-full flex-1 min-h-[155px] resize-none bg-transparent border-0 rounded-none p-0 pt-1 ruled-paper font-hand text-[23px] sm:text-[25px] text-[#2B2219] placeholder:text-[#8A7355]/55 focus:outline-none focus:ring-0"
        />
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#8A7355]">
          <span className="font-hand text-lg text-[#7A6246]">
            {value.trim() ? 'saved on this page' : 'saved in your browser only'}
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="min-h-[44px] px-3 text-xs font-sans font-medium text-[#7A6246] hover:text-[#27201A] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Skip question
          </button>
        </div>
      </div>

      <PressedFlowerSticker
        size={compact ? 42 : 52}
        className={`pointer-events-none absolute ${compact ? 'bottom-14 right-3 opacity-85' : 'bottom-14 right-6'} -rotate-12`}
      />

      <PageFooterMeta pageNumber="01" chapter="Happiest Moment" />
    </div>
  );
}

/* ---------------- ECHO PAGE 1 (Spread 1 Left) ---------------- */
export function EchoHappiestPage({ answers }: { answers: MemoryAnswers }) {
  const hasAnswer = answers.happiestMoment.trim().length > 0;
  return (
    <div className="relative flex flex-col h-full px-7 py-8">
      <PaperClipSticker size={28} className="absolute top-3 left-10 -rotate-6" />
      <PinkHeartSticker size={42} className="absolute bottom-14 right-7 rotate-12" />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Pressed Memory · 01
      </div>

      <div className="mt-6 relative bg-[#FFFBF2] border border-[#DFD2B4] p-5 pb-7 shadow-[0_10px_22px_-12px_rgba(39,32,26,0.28)] -rotate-1">
        <WashiTape variant="rose" className="absolute -top-2.5 right-6 rotate-3 w-16 h-4" />
        <div className="aspect-[16/9] bg-[#EFE5CD]/70 border border-[#D8C8A6] flex flex-col items-center justify-center px-4 text-center relative overflow-hidden">
          <div className="absolute inset-0 dot-paper opacity-55" />
          <SparkleBurstSticker size={36} className="relative mb-1.5" />
          <p className="relative font-display italic text-sm text-[#6E5A43]">
            Kept in memory · 2026
          </p>
        </div>
        <p className="mt-4 font-hand text-[23px] leading-snug text-[#2C2218] break-words">
          {hasAnswer
            ? `“${answers.happiestMoment.trim()}”`
            : '“Some good moments stay quietly in the heart without needing words.”'}
        </p>
      </div>

      <div className="mt-6 flex items-center gap-3">
        <InkStampBadge text="Worth Keeping" subtext="no. 01" />
        <p className="font-hand text-lg text-[#7A6246]">
          Here’s to more days that feel like this one.
        </p>
      </div>

      <PageFooterMeta pageNumber="02" chapter="Memory Note" align="left" />
    </div>
  );
}

/* ---------------- PAGE 2 — FUNNY MEMORIES ---------------- */
export function QuestionFunnyPage({
  value,
  onChange,
  onSkip,
  compact = false,
}: {
  value: string;
  onChange: (val: string) => void;
  onSkip: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`relative flex flex-col h-full ${compact ? 'px-5 py-6' : 'px-7 py-8'}`}>
      <WashiTape variant="rose" className="absolute -top-2 right-10 rotate-2 w-20" />
      <SmileyDoodleSticker
        size={compact ? 38 : 48}
        className={`absolute ${compact ? 'top-4 right-4' : 'top-7 right-6'} -rotate-6`}
      />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Chapter 02 · Laughter
      </div>

      <h2 className="mt-2 font-display heading-page-title font-semibold text-[#27201A] pr-12 text-balance">
        What made you laugh the most this year?
      </h2>

      <p className="mt-2 font-hand text-xl text-[#8A7355] leading-snug">
        An inside joke, a chaotic trip, or a text you still reread.
      </p>

      <div className="mt-5 relative flex-1 flex flex-col min-h-[168px]">
        <label htmlFor={compact ? 'q2-mobile' : 'q2-desktop'} className="sr-only">
          What made you laugh the most this year?
        </label>
        <textarea
          id={compact ? 'q2-mobile' : 'q2-desktop'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Tell the funny part..."
          maxLength={260}
          className="w-full flex-1 min-h-[155px] resize-none bg-transparent border-0 rounded-none p-0 pt-1 ruled-paper font-hand text-[23px] sm:text-[25px] text-[#2B2219] placeholder:text-[#8A7355]/55 focus:outline-none focus:ring-0"
        />
        <div className="mt-2 flex items-center justify-between gap-2 text-xs text-[#8A7355]">
          <span className="font-hand text-lg text-[#7A6246]">
            {value.trim() ? 'still makes me smile' : 'skip anytime'}
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="min-h-[44px] px-3 text-xs font-sans font-medium text-[#7A6246] hover:text-[#27201A] underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Skip question
          </button>
        </div>
      </div>

      <RibbonBowSticker
        size={compact ? 48 : 58}
        className={`absolute ${compact ? 'bottom-14 left-4 opacity-85' : 'bottom-14 left-6'} -rotate-6`}
      />

      <PageFooterMeta pageNumber="03" chapter="Funny Memories" />
    </div>
  );
}

/* ---------------- ECHO PAGE 2 (Spread 2 Left) ---------------- */
export function EchoFunnyPage({ answers }: { answers: MemoryAnswers }) {
  const hasAnswer = answers.funniestMemory.trim().length > 0;
  return (
    <div className="relative flex flex-col h-full px-7 py-8">
      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Pressed Memory · 02
      </div>

      <div className="mt-8 relative">
        <StickyNote variant="gold" tapeVariant="sage" className="rotate-1 py-6 px-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-[10px] font-sans uppercase tracking-[0.18em] text-[#7A602F]">
              Laughs Filed Away
            </span>
            <SmileyDoodleSticker size={36} className="rotate-6" />
          </div>
          <p className="font-hand text-[26px] leading-snug text-[#2E2212] break-words">
            {hasAnswer
              ? `“${answers.funniestMemory.trim()}”`
              : '“May 2027 give you at least a hundred reasons to laugh until your cheeks hurt.”'}
          </p>
        </StickyNote>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <GoldStarSticker size={44} className="-rotate-12" />
        <InkStampBadge text="Good Times" subtext="certified laugh" className="rotate-6" />
      </div>

      <PageFooterMeta pageNumber="04" chapter="Laugh Archive" align="left" />
    </div>
  );
}

/* ---------------- PAGE 3 — A LITTLE LESSON ---------------- */
export function QuestionLessonPage({
  value,
  onChange,
  onSkip,
  compact = false,
}: {
  value: string;
  onChange: (val: string) => void;
  onSkip: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`relative flex flex-col h-full ${compact ? 'px-5 py-6' : 'px-7 py-8'}`}>
      <WashiTape variant="sage" className="absolute -top-2 left-10 -rotate-2 w-20" />
      <PressedFlowerSticker
        size={compact ? 38 : 48}
        className={`absolute ${compact ? 'top-4 right-3' : 'top-6 right-6'} rotate-12`}
      />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Chapter 03 · Wisdom
      </div>

      <h2 className="mt-2 font-display heading-page-title font-semibold text-[#27201A] pr-10 text-balance">
        What did 2026 teach you?
      </h2>

      <p className="mt-1.5 font-hand text-xl text-[#8A7355]">
        Pick the note that feels closest to your heart.
      </p>

      <div className={`mt-4 flex flex-col ${compact ? 'gap-2.5' : 'gap-3'}`}>
        {LESSON_OPTIONS.map((opt, index) => {
          const selected = value === opt.label;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.label)}
              aria-pressed={selected}
              className={`group relative w-full text-left min-h-[54px] px-4 py-3 border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                selected
                  ? 'bg-[#FFFBF0] border-[#8A6D3B] shadow-[0_6px_16px_-8px_rgba(39,32,26,0.32)] -translate-y-0.5'
                  : 'bg-[#FAF3E3]/75 border-[#CFC0A0] hover:bg-[#FFFBF2] hover:border-[#A68B5C]'
              }`}
              style={{
                transform: selected
                  ? 'rotate(-0.4deg)'
                  : `rotate(${index % 2 === 0 ? '-0.6deg' : '0.6deg'})`,
              }}
            >
              <div className="min-w-0">
                <span className="block font-display text-[15px] sm:text-base font-medium text-[#27201A] leading-snug">
                  {opt.label}
                </span>
                <span className="block font-hand text-[17px] text-[#7A6246] leading-tight mt-0.5">
                  {opt.note}
                </span>
              </div>
              <span
                aria-hidden="true"
                className={`shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                  selected
                    ? 'bg-[#D9B879] border-[#7D5E2F] text-[#22190D]'
                    : 'border-[#B8A582] bg-transparent'
                }`}
              >
                {selected && <Check className="w-3.5 h-3.5" strokeWidth={2.6} />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-2 flex justify-end">
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[44px] px-3 text-xs font-sans font-medium text-[#7A6246] hover:text-[#27201A] underline underline-offset-4 transition-colors cursor-pointer"
        >
          Skip question
        </button>
      </div>

      <PageFooterMeta pageNumber="05" chapter="A Little Lesson" />
    </div>
  );
}

/* ---------------- ECHO PAGE 3 (Spread 3 Left) ---------------- */
export function EchoLessonPage({ answers }: { answers: MemoryAnswers }) {
  return (
    <div className="relative flex flex-col h-full px-7 py-8">
      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Pressed Memory · 03
      </div>

      <div className="mt-8 flex flex-col items-center text-center px-2">
        <RibbonBowSticker size={66} className="mb-4" />
        <p className="text-[10px] font-sans uppercase tracking-[0.22em] text-[#8A7355]">
          Carrying Into 2027
        </p>
        <div className="w-12 h-px bg-[#8A7355]/40 my-4" />
        <p className="font-display italic text-2xl leading-snug text-[#27201A] max-w-[270px]">
          {answers.lesson ? `“${answers.lesson}”` : '“Every quiet season teaches us something gently.”'}
        </p>
        <div className="w-12 h-px bg-[#8A7355]/40 my-4" />
        <p className="font-hand text-xl text-[#7A6246]">
          Keep this folded somewhere safe.
        </p>
      </div>

      <VintageStampSticker
        year="2027"
        label="FORWARD"
        size={78}
        className="mt-auto mb-5 self-end -rotate-6"
      />

      <PageFooterMeta pageNumber="06" chapter="Note to Self" align="left" />
    </div>
  );
}

/* ---------------- PAGE 4 — ONE WORD FOR 2026 ---------------- */
export function QuestionWordPage({
  value,
  onChange,
  onSkip,
  compact = false,
}: {
  value: string;
  onChange: (val: string) => void;
  onSkip: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`relative flex flex-col h-full ${compact ? 'px-5 py-6' : 'px-7 py-8'}`}>
      <WashiTape variant="gold" className="absolute -top-2 right-8 -rotate-3 w-20" />
      <SparkleBurstSticker
        size={compact ? 36 : 44}
        className={`absolute ${compact ? 'top-4 right-4' : 'top-7 right-6'} rotate-6`}
      />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Chapter 04 · Snapshot
      </div>

      <h2 className="mt-2 font-display heading-page-title font-semibold text-[#27201A] pr-10 text-balance">
        Choose one word for your 2026.
      </h2>

      <p className="mt-1.5 font-hand text-xl text-[#8A7355]">
        Stamp the title onto this year’s chapter.
      </p>

      <div className={`mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3`}>
        {YEAR_WORD_OPTIONS.map((opt, idx) => {
          const selected = value === opt.label;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.label)}
              aria-pressed={selected}
              className={`relative min-h-[78px] px-4 py-4 border-2 transition-all duration-200 cursor-pointer flex flex-col items-center justify-center text-center ${
                selected
                  ? 'bg-[#FFFBF0] border-[#8A6D3B] border-solid shadow-[0_8px_20px_-10px_rgba(39,32,26,0.35)] -translate-y-0.5'
                  : 'bg-[#FAF3E3]/70 border-dashed border-[#BBA884] hover:bg-[#FFFBF2] hover:border-[#8A7355]'
              }`}
              style={{
                transform: `rotate(${idx % 2 === 0 ? '-1deg' : '1.1deg'})`,
              }}
            >
              <span className="text-[9px] font-sans uppercase tracking-[0.18em] text-[#8A7355]">
                {opt.code}
              </span>
              <span className="mt-1 font-display text-xl font-semibold text-[#27201A]">
                {opt.label}
              </span>
              {selected && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#D9B879] text-[#22190D] flex items-center justify-center">
                  <Check className="w-3 h-3" strokeWidth={2.8} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-auto pt-4 flex items-center justify-between gap-2">
        <PinkHeartSticker size={compact ? 32 : 38} className="-rotate-12" />
        <button
          type="button"
          onClick={onSkip}
          className="min-h-[44px] px-3 text-xs font-sans font-medium text-[#7A6246] hover:text-[#27201A] underline underline-offset-4 transition-colors cursor-pointer"
        >
          Skip question
        </button>
      </div>

      <PageFooterMeta pageNumber="07" chapter="One Word" />
    </div>
  );
}

/* ---------------- ECHO PAGE 4 (Spread 4 Left) ---------------- */
export function EchoWordPage({ answers }: { answers: MemoryAnswers }) {
  const chosenWord = answers.yearWord ? answers.yearWord.replace(/\.$/, '') : 'Unforgettable';
  return (
    <div className="relative flex flex-col h-full px-7 py-8">
      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Chapter Title · Seal
      </div>

      <div className="my-auto flex flex-col items-center text-center">
        <div className="relative w-44 h-44 rounded-full border-2 border-dashed border-[#8A7355]/60 flex flex-col items-center justify-center p-4 bg-[#FAF4E5]/70 shadow-inner">
          <div className="absolute inset-2 rounded-full border border-[#8A7355]/35" />
          <span className="text-[9px] font-sans uppercase tracking-[0.22em] text-[#8A7355]">
            Official 2026 Word
          </span>
          <span className="mt-1.5 font-display text-2xl font-bold text-[#27201A] leading-tight">
            {chosenWord}
          </span>
          <span className="mt-1 font-hand text-lg text-[#B57B74]">
            archived with love
          </span>
        </div>

        <p className="mt-6 font-hand text-xl text-[#6B5742] max-w-[230px] leading-snug">
          Now turn right for a well-deserved laugh before the clock strikes twelve.
        </p>
      </div>

      <GoldStarSticker size={40} className="absolute top-12 right-8 rotate-12" />
      <FireworkDoodleSticker size={44} className="absolute bottom-14 left-7 -rotate-6" />

      <PageFooterMeta pageNumber="08" chapter="Your Seal" align="left" />
    </div>
  );
}

/* ---------------- COMEDY ARCHIVE PAGE ---------------- */
export function ComedyArchivePage({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`relative flex flex-col h-full ${compact ? 'px-5 py-6' : 'px-7 py-7'}`}>
      <SmileyDoodleSticker
        size={compact ? 36 : 44}
        className={`absolute ${compact ? 'top-4 right-4' : 'top-5 right-6'} rotate-12`}
      />

      <div className="text-[11px] font-sans uppercase tracking-[0.2em] text-[#B57B74] font-semibold">
        Intermission · Laughs
      </div>

      <h2 className="mt-1.5 font-display heading-page-title font-bold text-[#27201A] pr-10">
        2026: The Comedy Archive
      </h2>

      <div className={`mt-4 flex flex-col ${compact ? 'gap-3.5' : 'gap-4'}`}>
        {COMEDY_JOKES.map((joke, idx) => (
          <motion.div
            key={joke.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + idx * 0.12, duration: 0.45 }}
            className="relative bg-[#FFFBF2] border border-[#DCCFB3] px-4 py-3.5 shadow-[0_6px_14px_-10px_rgba(39,32,26,0.3)]"
            style={{ transform: `rotate(${joke.tilt})` }}
          >
            <WashiTape
              variant={joke.tapeColor}
              className="absolute -top-2.5 left-5 w-14 h-3.5 -rotate-2"
            />
            <p className="font-display text-[14.5px] sm:text-[15.5px] leading-snug text-[#27201A]">
              “{joke.text}”
            </p>
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="font-hand text-[17px] text-[#B57B74] leading-none">
                {joke.doodleNote}
              </span>
              <span className="text-[10px] font-sans uppercase tracking-[0.16em] text-[#8A7355] tabular-nums">
                Joke 0{idx + 1}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-auto pt-3 flex items-center justify-between gap-2">
        <InkStampBadge text="Too Real" subtext="sorry not sorry" className="rotate-3" />
        <SparkleBurstSticker size={compact ? 32 : 38} className="-rotate-6" />
      </div>

      <PageFooterMeta pageNumber="09" chapter="Comedy Archive" />
    </div>
  );
}

/* ---------------- PERSONALIZED TIME CAPSULE (Spread 5 Left) ---------------- */
export function TimeCapsulePage({ answers }: { answers: MemoryAnswers }) {
  const hasAny =
    answers.happiestMoment.trim() ||
    answers.funniestMemory.trim() ||
    answers.lesson ||
    answers.yearWord;

  return (
    <div className="relative flex flex-col h-full px-7 py-7">
      <BuntingBannerSticker size={140} className="absolute -top-1 left-1/2 -translate-x-1/2" />

      <div className="mt-8 text-[11px] font-sans uppercase tracking-[0.2em] text-[#8A7355]">
        Your 2026 Capsule
      </div>

      <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#27201A]">
        Pages You Kept
      </h3>

      <div className="mt-4 space-y-3.5 text-sm">
        <div className="border-b border-[#8A7355]/20 pb-2.5">
          <span className="block text-[10px] font-sans uppercase tracking-[0.18em] text-[#8A7355]">
            Happiest Moment
          </span>
          <p className="mt-0.5 font-hand text-[21px] leading-snug text-[#27201A] break-words">
            {answers.happiestMoment.trim() || 'Quietly treasured off the page.'}
          </p>
        </div>

        <div className="border-b border-[#8A7355]/20 pb-2.5">
          <span className="block text-[10px] font-sans uppercase tracking-[0.18em] text-[#8A7355]">
            Funniest Memory
          </span>
          <p className="mt-0.5 font-hand text-[21px] leading-snug text-[#27201A] break-words">
            {answers.funniestMemory.trim() || 'Plenty of smiles left to discover.'}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <div>
            <span className="block text-[10px] font-sans uppercase tracking-[0.18em] text-[#8A7355]">
              Lesson
            </span>
            <p className="mt-0.5 font-display text-[13.5px] leading-snug text-[#27201A]">
              {answers.lesson || 'Trusting the journey.'}
            </p>
          </div>
          <div>
            <span className="block text-[10px] font-sans uppercase tracking-[0.18em] text-[#8A7355]">
              One Word
            </span>
            <p className="mt-0.5 font-display text-[15px] font-semibold text-[#A68240]">
              {answers.yearWord || 'Unforgettable.'}
            </p>
          </div>
        </div>
      </div>

      {!hasAny && (
        <p className="mt-4 font-hand text-lg text-[#7A6246]">
          You kept things light and breezed right to midnight — we love that too.
        </p>
      )}

      <div className="mt-auto mb-3 flex items-center justify-between">
        <PressedFlowerSticker size={46} className="-rotate-12" />
        <MiniEnvelopeSticker size={66} className="rotate-6" />
      </div>

      <PageFooterMeta pageNumber="10" chapter="Time Capsule" align="left" />
    </div>
  );
}

/* ---------------- FINAL PAGE — HELLO, 2027! ---------------- */
export function Welcome2027Page({
  answers,
  celebrationPhase,
  onCelebrate,
  onShare,
  onRestart,
  shareCopied,
  compact = false,
}: {
  answers: MemoryAnswers;
  celebrationPhase: CelebrationPhase;
  onCelebrate: () => void;
  onShare: () => void;
  onRestart: () => void;
  shareCopied: boolean;
  compact?: boolean;
}) {
  const isCelebrating = celebrationPhase !== 'idle';
  const wordHint = answers.yearWord
    ? `After a ${answers.yearWord.replace(/\.$/, '').toLowerCase()} 2026, may `
    : 'After everything 2026 brought, may ';

  const buttonLabel =
    celebrationPhase === 'idle'
      ? 'CELEBRATE 2027'
      : celebrationPhase === 'celebrating'
      ? 'MAKE A WISH!'
      : 'CELEBRATE AGAIN';

  return (
    <div
      className={`relative flex flex-col h-full items-center text-center ${
        compact ? 'px-5 py-6' : 'px-7 py-7'
      }`}
    >
      <FireworkDoodleSticker
        size={compact ? 38 : 48}
        className={`absolute ${compact ? 'top-3 left-3' : 'top-5 left-5'} -rotate-12`}
      />
      <GoldStarSticker
        size={compact ? 36 : 44}
        className={`absolute ${compact ? 'top-3 right-3' : 'top-5 right-5'} rotate-12`}
      />

      <div className="mt-2 text-[11px] font-sans uppercase tracking-[0.22em] text-[#8A7355]">
        The Next Chapter
      </div>

      <h2 className="mt-1.5 font-display text-[clamp(2rem,4.2vw,2.75rem)] font-bold text-[#27201A] leading-[1.06]">
        HELLO, 2027!
      </h2>

      <p className="mt-1.5 font-display italic text-base text-[#8A7355]">
        The best is still unwritten.
      </p>

      <div className="w-16 h-px bg-[#D9B879] my-3.5" />

      {!isCelebrating ? (
        <p className="font-hand text-[21px] sm:text-[22px] leading-snug text-[#46382B] max-w-[300px]">
          {wordHint}this new year feel lighter, braver, and wonderfully yours.
        </p>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 6 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[310px]"
        >
          <p className="font-hand text-[21px] sm:text-[22px] leading-snug text-[#3A2D21]">
            “Here’s to new beginnings, unexpected adventures and beautiful little moments.”
          </p>
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: celebrationPhase === 'complete' ? 0.1 : 0.35, duration: 0.45 }}
            className="mt-2 font-display text-sm sm:text-base font-bold tracking-[0.08em] text-[#A68240] uppercase"
          >
            Happy New Year 2027!
          </motion.p>
        </motion.div>
      )}

      {/* Compact personal summary on mobile single-page view */}
      {compact && (answers.yearWord || answers.lesson) && (
        <div className="mt-3 text-xs font-sans text-[#6B5742] border-y border-[#8A7355]/20 py-2 w-full">
          {answers.yearWord && (
            <span>
              2026: <strong className="text-[#27201A]">{answers.yearWord}</strong>
            </span>
          )}
          {answers.yearWord && answers.lesson && <span aria-hidden="true"> · </span>}
          {answers.lesson && <span>{answers.lesson}</span>}
        </div>
      )}

      {/* Prominent interactive celebration CTA */}
      <div className="mt-5 w-full max-w-[260px]">
        <button
          type="button"
          onClick={onCelebrate}
          className="btn-gold w-full min-h-[48px] px-6 py-3 rounded-[3px] font-sans text-xs sm:text-[13px] font-bold tracking-[0.14em] uppercase cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>{buttonLabel}</span>
        </button>
      </div>

      {/* Secondary actions */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={onShare}
          className="min-h-[44px] px-3.5 py-2 border border-[#8A7355]/45 bg-[#FFFBF2]/75 hover:bg-[#FFFBF2] text-[#3B2E22] font-sans text-xs font-medium rounded-[3px] transition-colors cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
        >
          {shareCopied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#5D7B57]" />
              <span>Wishes Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" />
              <span>Share your New Year wishes</span>
            </>
          )}
        </button>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="mt-1 min-h-[44px] px-3 text-xs font-sans font-medium text-[#7A6246] hover:text-[#27201A] underline underline-offset-4 transition-colors cursor-pointer inline-flex items-center gap-1.5"
      >
        <RotateCcw className="w-3.5 h-3.5" />
        <span>Start Again</span>
      </button>

      <div className="mt-auto w-full">
        <PageFooterMeta pageNumber={compact ? '06' : '11'} chapter="Welcome 2027" />
      </div>
    </div>
  );
}
