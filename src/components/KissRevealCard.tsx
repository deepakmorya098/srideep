import { useRef, useState } from 'react';
import { ChevronRight, Heart, RotateCcw } from 'lucide-react';
import { triggerRomanticBurst } from './AmbientPetals';
import { playKissPop } from '../utils/sound';

const LIP_KISS_SRC = '/src/assets/images/romantic_lipstick_kiss_1798726315247.jpg';
const COUPLE_KISS_SRC = '/src/assets/images/golden_hour_kiss_silhouette_1798726314325.jpg';

const KISS_NOTES = [
  'एक प्यारा सा किस मेरी श्री के लिए',
  '2027 की पहली मीठी मुस्कान और ढेर सारा प्यार',
  'दूर होकर भी सबसे क़रीब हो तुम',
  'भोलेनाथ करें अगली किस सामने हो',
];

interface KissRevealCardProps {
  soundEnabled: boolean;
}

export function KissRevealCard({ soundEnabled }: KissRevealCardProps) {
  const [revealProgress, setRevealProgress] = useState(0); // 0 to 100
  const [activePhoto, setActivePhoto] = useState<'lip' | 'couple'>('lip');
  const [imgErrors, setImgErrors] = useState<{ lip: boolean; couple: boolean }>({
    lip: false,
    couple: false,
  });
  const [kissCount, setKissCount] = useState(0);
  const [floatingTag, setFloatingTag] = useState<{ id: number; text: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const dragStartXRef = useRef<number | null>(null);

  const isRevealed = revealProgress >= 92;

  const fireKissCelebration = (clientX?: number, clientY?: number) => {
    const rect = cardRef.current?.getBoundingClientRect();
    const x = clientX ?? (rect ? rect.left + rect.width / 2 : window.innerWidth / 2);
    const y = clientY ?? (rect ? rect.top + rect.height / 2 : window.innerHeight / 2);

    playKissPop(soundEnabled);
    triggerRomanticBurst({ x, y, kind: 'hearts', count: 26 });

    setKissCount((prev) => {
      const next = prev + 1;
      setFloatingTag({
        id: Date.now(),
        text: KISS_NOTES[(next - 1) % KISS_NOTES.length],
      });
      return next;
    });
  };

  const completeReveal = (clientX?: number, clientY?: number) => {
    setRevealProgress(100);
    fireKissCelebration(clientX, clientY);
  };

  const updateFromClientX = (clientX: number, finishCheck = false) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const usableWidth = Math.max(1, rect.width - 52);
    const raw = ((clientX - rect.left - 26) / usableWidth) * 100;
    const clamped = Math.max(0, Math.min(100, raw));

    if (clamped >= 74) {
      setRevealProgress(100);
      if (!isRevealed) {
        fireKissCelebration(clientX, rect.top);
      }
    } else if (finishCheck) {
      // Smoothly snap back if user barely dragged
      setRevealProgress(clamped > 42 ? 100 : 0);
      if (clamped > 42 && !isRevealed) {
        fireKissCelebration(clientX, rect.top);
      }
    } else {
      setRevealProgress(clamped);
    }
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isRevealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartXRef.current = e.clientX;
    setIsDragging(true);
    updateFromClientX(e.clientX, false);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || isRevealed) return;
    updateFromClientX(e.clientX, false);
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setIsDragging(false);
    const startX = dragStartXRef.current;
    dragStartXRef.current = null;
    if (startX !== null && Math.abs(e.clientX - startX) < 12) {
      completeReveal(e.clientX, e.clientY);
      return;
    }
    updateFromClientX(e.clientX, true);
  };

  const handleCardTap = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isRevealed) {
      completeReveal(e.clientX, e.clientY);
    } else {
      fireKissCelebration(e.clientX, e.clientY);
    }
  };

  const currentSrc = activePhoto === 'lip' ? LIP_KISS_SRC : COUPLE_KISS_SRC;
  const currentError = activePhoto === 'lip' ? imgErrors.lip : imgErrors.couple;

  return (
    <section
      id="kiss"
      ref={cardRef}
      className="animate-gentle-rise relative overflow-hidden rounded-[28px] bg-[#220d14] p-5 sm:p-6 ring-1 ring-[#d4af6a]/25 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)]"
      style={{ animationDelay: '90ms' }}
    >
      {/* Header row with segmented toggle */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl sm:text-[26px] font-semibold leading-tight text-[#f7efe8]">
            A Kiss for You
          </h2>
          <p className="font-hindi mt-0.5 text-xs sm:text-[13px] text-[#d2c1b4]">
            {isRevealed ? 'तस्वीर पर क्लिक करके प्यार भेजें' : 'स्लाइड या क्लिक करके देखें'}
          </p>
        </div>

        {/* Clean interactive photo switcher */}
        <div className="flex items-center gap-1 rounded-full bg-[#17090d]/80 p-1 ring-1 ring-[#d4af6a]/20 shrink-0">
          <button
            type="button"
            onClick={() => setActivePhoto('lip')}
            className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition whitespace-nowrap cursor-pointer ${
              activePhoto === 'lip'
                ? 'bg-[#b02a44] text-[#fffaf5]'
                : 'text-[#d2c1b4] hover:text-[#f7efe8]'
            }`}
          >
            Lip Kiss
          </button>
          <button
            type="button"
            onClick={() => setActivePhoto('couple')}
            className={`min-h-[34px] rounded-full px-3 text-xs font-medium transition whitespace-nowrap cursor-pointer ${
              activePhoto === 'couple'
                ? 'bg-[#b02a44] text-[#fffaf5]'
                : 'text-[#d2c1b4] hover:text-[#f7efe8]'
            }`}
          >
            Together
          </button>
        </div>
      </div>

      {/* Interactive Kiss Frame */}
      <div
        role="button"
        tabIndex={0}
        aria-label={
          isRevealed
            ? 'Tap to send another kiss and floating hearts'
            : 'Click or slide below to reveal your lip kiss surprise'
        }
        onClick={handleCardTap}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (!isRevealed) completeReveal();
            else fireKissCelebration();
          }
        }}
        className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#17090d] ring-1 ring-[#d4af6a]/25 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a]"
      >
        {/* Revealed Photo underneath */}
        {!currentError ? (
          <img
            src={currentSrc}
            alt={
              activePhoto === 'lip'
                ? 'Ruby crimson lipstick kiss mark on textured handmade ivory paper with gold flecks and a rose petal'
                : 'Romantic silhouette of a loving Indian couple kissing beneath warm golden New Year fairy lights'
            }
            referrerPolicy="no-referrer"
            onError={() =>
              setImgErrors((prev) => ({
                ...prev,
                [activePhoto]: true,
              }))
            }
            className={`h-full w-full object-cover transition-transform duration-700 ${
              isRevealed ? 'scale-100 group-hover:scale-[1.03]' : 'scale-105'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[radial-gradient(circle,#59182e_0%,#1c0a10_80%)] text-[#e86a82]">
            <Heart className="h-14 w-14 fill-current" />
            <span className="font-hindi mt-3 text-base text-[#f7efe8]">एक प्यारा सा किस</span>
          </div>
        )}

        {/* Measured bottom caption scrim once revealed */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#17090d]/85 via-[#17090d]/35 to-transparent px-4 pb-3.5 pt-10 transition-opacity duration-300 ${
            isRevealed ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="flex items-center justify-between gap-2 text-xs sm:text-[13px] text-[#f7efe8]">
            <span className="font-hindi truncate">
              {kissCount > 0
                ? KISS_NOTES[(kissCount - 1) % KISS_NOTES.length]
                : 'एक प्यारा सा किस मेरी श्री के लिए'}
            </span>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#f3dfb0] shrink-0">
              <Heart className="h-3.5 w-3.5 fill-[#d94862] text-[#d94862]" />
              {kissCount > 0 ? kissCount : 'Tap'}
            </span>
          </div>
        </div>

        {/* Velvet Curtain Overlay that slides smoothly away */}
        <div
          style={{
            transform: `translateX(${revealProgress}%)`,
            transition: isDragging ? 'none' : 'transform 0.52s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(ellipse_at_center,#4a1527_0%,#260c15_68%,#1a080e_100%)] px-6 text-center"
        >
          <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-[#d94862]/15 ring-1 ring-[#d4af6a]/40 text-[#f08a9e]">
            <Heart className="h-7 w-7 fill-[#d94862] text-[#d94862]" />
          </div>
          <p className="font-display text-2xl sm:text-[26px] font-semibold text-[#f5e2ba]">
            Tap or Slide for a Kiss
          </p>
          <p className="font-hindi mt-1.5 text-sm text-[#f7efe8]/80">
            अपनी प्यारी सी किस देखने के लिए स्लाइड या क्लिक करें
          </p>
        </div>

        {/* Floating kiss message pop */}
        {floatingTag && (
          <div
            key={floatingTag.id}
            className="animate-float-kiss pointer-events-none absolute left-1/2 top-1/2 z-20 whitespace-nowrap rounded-full bg-[#17090d]/85 px-4 py-1.5 text-xs sm:text-sm font-hindi text-[#f5e2ba] ring-1 ring-[#d4af6a]/45 backdrop-blur-sm"
          >
            {floatingTag.text}
          </div>
        )}
      </div>

      {/* Tactile Slide Handle Bar (before reveal) OR Action Bar (after reveal) */}
      <div className="mt-4">
        {!isRevealed ? (
          <div
            ref={trackRef}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            className="relative flex h-13 w-full items-center overflow-hidden rounded-full bg-[#17090d] p-1 ring-1 ring-[#d4af6a]/30 touch-none select-none cursor-grab active:cursor-grabbing"
          >
            {/* Progress fill */}
            <div
              style={{ width: `${Math.max(12, revealProgress)}%` }}
              className="pointer-events-none absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#8f1d36] to-[#d94862]/85 transition-[width] duration-75"
            />

            {/* Label */}
            <span className="pointer-events-none relative z-0 mx-auto text-sm font-medium text-[#f5e2ba]/90 whitespace-nowrap">
              स्लाइड करें · Slide to Reveal Kiss
            </span>

            {/* Draggable satin knob */}
            <div
              style={{
                left: `calc(${revealProgress}% - ${revealProgress * 0.44}px + 4px)`,
                transition: isDragging ? 'none' : 'left 0.45s cubic-bezier(0.16, 1, 0.3, 1)',
              }}
              className="absolute top-1 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-[#f3dfb0] to-[#c99b49] text-[#17090d] shadow-lg"
            >
              <ChevronRight className="h-5 w-5" />
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => fireKissCelebration()}
              className="flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#b02a44] to-[#d94862] px-5 text-sm font-medium text-[#fffaf5] shadow-[0_8px_24px_-8px_rgba(217,72,98,0.65)] transition hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer whitespace-nowrap"
            >
              <Heart className="h-4 w-4 fill-current shrink-0" />
              <span>Send Another Kiss</span>
            </button>
            <button
              type="button"
              onClick={() => setRevealProgress(0)}
              aria-label="Reset kiss slider"
              className="flex min-h-[46px] items-center justify-center gap-1.5 rounded-full bg-[#381722] px-4 text-xs sm:text-sm font-medium text-[#f5e2ba] ring-1 ring-[#d4af6a]/25 transition hover:bg-[#491e2c] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Slide Again</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
