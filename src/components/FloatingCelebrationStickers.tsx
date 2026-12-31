import { AnimatePresence, motion } from 'framer-motion';
import {
  FireworkDoodleSticker,
  GoldStarSticker,
  MiniEnvelopeSticker,
  PinkHeartSticker,
  PressedFlowerSticker,
  RibbonBowSticker,
  SmileyDoodleSticker,
  SparkleBurstSticker,
} from './ScrapbookStickers';

interface FloatingCelebrationStickersProps {
  active: boolean;
  burstKey: number;
}

const DESKTOP_STICKERS = [
  { id: 'st1', left: '4%', top: '14%', rotate: -14, delay: 0.05, kind: 'star', size: 54 },
  { id: 'st2', left: '8%', top: '62%', rotate: 10, delay: 0.18, kind: 'flower', size: 58 },
  { id: 'st3', left: '11%', top: '36%', rotate: -8, delay: 0.3, kind: 'heart', size: 46 },
  { id: 'st4', left: '88%', top: '16%', rotate: 16, delay: 0.1, kind: 'firework', size: 60 },
  { id: 'st5', left: '91%', top: '52%', rotate: -10, delay: 0.24, kind: 'ribbon', size: 64 },
  { id: 'st6', left: '85%', top: '76%', rotate: 8, delay: 0.36, kind: 'smiley', size: 50 },
  { id: 'st7', left: '20%', top: '7%', rotate: 12, delay: 0.42, kind: 'sparkle', size: 44 },
  { id: 'st8', left: '76%', top: '8%', rotate: -12, delay: 0.2, kind: 'envelope', size: 66 },
] as const;

const MOBILE_STICKERS = [
  { id: 'm1', left: '3%', top: '9%', rotate: -12, delay: 0.05, kind: 'star', size: 38 },
  { id: 'm2', left: '84%', top: '8%', rotate: 14, delay: 0.14, kind: 'firework', size: 40 },
  { id: 'm3', left: '3%', top: '82%', rotate: 10, delay: 0.24, kind: 'heart', size: 34 },
  { id: 'm4', left: '84%', top: '81%', rotate: -10, delay: 0.32, kind: 'sparkle', size: 34 },
] as const;

function renderSticker(kind: string, size: number) {
  switch (kind) {
    case 'star':
      return <GoldStarSticker size={size} />;
    case 'flower':
      return <PressedFlowerSticker size={size} />;
    case 'heart':
      return <PinkHeartSticker size={size} />;
    case 'firework':
      return <FireworkDoodleSticker size={size} />;
    case 'ribbon':
      return <RibbonBowSticker size={size} />;
    case 'smiley':
      return <SmileyDoodleSticker size={size} />;
    case 'envelope':
      return <MiniEnvelopeSticker size={size} />;
    default:
      return <SparkleBurstSticker size={size} />;
  }
}

export function FloatingCelebrationStickers({
  active,
  burstKey,
}: FloatingCelebrationStickersProps) {
  return (
    <AnimatePresence>
      {active && (
        <div
          key={burstKey}
          aria-hidden="true"
          className="fixed inset-0 z-20 pointer-events-none overflow-hidden"
        >
          {/* Desktop / Tablet edge stickers — kept out of center reading zone */}
          <div className="hidden md:block">
            {DESKTOP_STICKERS.map((s) => (
              <motion.div
                key={s.id}
                style={{ left: s.left, top: s.top }}
                className="fixed"
                initial={{ opacity: 0, y: 42, scale: 0.55, rotate: s.rotate - 18 }}
                animate={{
                  opacity: 1,
                  y: [0, -10, 0],
                  scale: 1,
                  rotate: [s.rotate, s.rotate + 4, s.rotate],
                }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{
                  opacity: { duration: 0.45, delay: s.delay },
                  scale: { duration: 0.55, delay: s.delay, ease: [0.16, 1, 0.3, 1] },
                  y: {
                    duration: 4.4,
                    delay: s.delay + 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  rotate: {
                    duration: 5.2,
                    delay: s.delay + 0.4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              >
                {renderSticker(s.kind, s.size)}
              </motion.div>
            ))}
          </div>

          {/* Mobile minimal corner stickers */}
          <div className="block md:hidden">
            {MOBILE_STICKERS.map((s) => (
              <motion.div
                key={s.id}
                style={{ left: s.left, top: s.top }}
                className="fixed"
                initial={{ opacity: 0, y: 24, scale: 0.6, rotate: s.rotate - 10 }}
                animate={{
                  opacity: 0.95,
                  y: [0, -6, 0],
                  scale: 1,
                  rotate: s.rotate,
                }}
                exit={{ opacity: 0, scale: 0.65 }}
                transition={{
                  opacity: { duration: 0.4, delay: s.delay },
                  scale: { duration: 0.5, delay: s.delay, ease: [0.16, 1, 0.3, 1] },
                  y: { duration: 4, delay: s.delay + 0.3, repeat: Infinity, ease: 'easeInOut' },
                }}
              >
                {renderSticker(s.kind, s.size)}
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
