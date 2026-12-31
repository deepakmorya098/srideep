import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';
import { AmbientPetals, triggerRomanticBurst } from './components/AmbientPetals';
import { GreetingCard } from './components/GreetingCard';
import { KissRevealCard } from './components/KissRevealCard';
import { LoveBalanceCard } from './components/LoveBalanceCard';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { playSoftChime } from './utils/sound';

export default function App() {
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    // Gentle welcoming shimmer of golden sparks right after opening
    const timer = window.setTimeout(() => {
      triggerRomanticBurst({
        x: window.innerWidth * 0.5,
        y: Math.min(260, window.innerHeight * 0.28),
        kind: 'gold',
        count: 26,
      });
    }, 350);
    return () => window.clearTimeout(timer);
  }, []);

  const handleShowerHearts = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    playSoftChime(soundEnabled);
    triggerRomanticBurst({
      x: rect.left + rect.width / 2,
      y: rect.bottom + 12,
      kind: 'hearts',
      count: 34,
    });
    triggerRomanticBurst({
      x: window.innerWidth * 0.3,
      y: window.innerHeight * 0.35,
      kind: 'petals',
      count: 18,
    });
    triggerRomanticBurst({
      x: window.innerWidth * 0.72,
      y: window.innerHeight * 0.38,
      kind: 'gold',
      count: 18,
    });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip text-[#f7efe8]">
      <AmbientPetals />

      {/* Quiet 3-zone top bar */}
      <header className="sticky top-0 z-30 border-b border-[#d4af6a]/15 bg-[#17090d]/80 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-10">
          <a
            href="#greeting"
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#f5e2ba] whitespace-nowrap shrink-0"
          >
            For Sri
          </a>

          <nav
            aria-label="Card sections"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#d2c1b4]"
          >
            <a
              href="#greeting"
              className="transition-colors hover:text-[#f5e2ba] whitespace-nowrap shrink-0"
            >
              Greeting
            </a>
            <a
              href="#kiss"
              className="transition-colors hover:text-[#f5e2ba] whitespace-nowrap shrink-0"
            >
              Kiss
            </a>
            <a
              href="#balance"
              className="transition-colors hover:text-[#f5e2ba] whitespace-nowrap shrink-0"
            >
              Love Balance
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton />
            <button
              type="button"
              onClick={handleShowerHearts}
              className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full bg-[#b02a44] px-4 text-xs sm:text-sm font-medium text-[#fffaf5] transition hover:bg-[#c8324e] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer whitespace-nowrap shrink-0"
            >
              <Heart className="h-3.5 w-3.5 fill-current shrink-0" />
              <span>Shower Hearts</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content — mobile-first vertical card stack, full 2-column spread on desktop */}
      <main className="relative z-20 mx-auto max-w-6xl px-4 pb-16 pt-5 sm:px-6 sm:pt-7 lg:px-10 lg:pt-9">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Primary Greeting Card — shown immediately on open */}
          <div className="lg:col-span-7">
            <GreetingCard
              soundEnabled={soundEnabled}
              onToggleSound={() => setSoundEnabled((prev) => !prev)}
            />
          </div>

          {/* Right Column: Interactive Kiss Reveal + Check Your Love Balance */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <KissRevealCard soundEnabled={soundEnabled} />
            <LoveBalanceCard soundEnabled={soundEnabled} />
          </div>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="relative z-20 border-t border-[#d4af6a]/15 py-6 text-center">
        <p className="font-hindi text-sm text-[#d2c1b4]/85">
          हर हर महादेव · हमेशा खुश और स्वस्थ रहो, मेरी श्री · Happy New Year 2027
        </p>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
