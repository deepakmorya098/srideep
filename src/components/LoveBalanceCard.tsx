import { useEffect, useRef, useState } from 'react';
import { Heart, Infinity as InfinityIcon } from 'lucide-react';
import { triggerRomanticBurst } from './AmbientPetals';
import { playSoftChime } from '../utils/sound';

interface LoveBalanceCardProps {
  soundEnabled: boolean;
}

const CHECK_STEPS = [
  '1,000',
  '25,000',
  '1,00,000',
  '99,99,999',
  'Limit Exceeded...',
];

export function LoveBalanceCard({ soundEnabled }: LoveBalanceCardProps) {
  const [status, setStatus] = useState<'idle' | 'checking' | 'unlimited'>('idle');
  const [tickerText, setTickerText] = useState('0');
  const sectionRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
      }
    };
  }, []);

  const handleCheckBalance = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (status === 'checking') return;

    const rect = e.currentTarget.getBoundingClientRect();
    if (status === 'unlimited') {
      playSoftChime(soundEnabled);
      triggerRomanticBurst({
        x: rect.left + rect.width / 2,
        y: rect.top,
        kind: 'hearts',
        count: 32,
      });
      return;
    }

    setStatus('checking');
    let idx = 0;
    setTickerText(CHECK_STEPS[0]);

    timerRef.current = window.setInterval(() => {
      idx += 1;
      if (idx < CHECK_STEPS.length) {
        setTickerText(CHECK_STEPS[idx]);
      } else {
        if (timerRef.current !== null) {
          window.clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setStatus('unlimited');
        playSoftChime(soundEnabled);
        const cardRect = sectionRef.current?.getBoundingClientRect();
        triggerRomanticBurst({
          x: cardRect ? cardRect.left + cardRect.width / 2 : rect.left + rect.width / 2,
          y: cardRect ? cardRect.top + cardRect.height * 0.45 : rect.top,
          kind: 'hearts',
          count: 42,
        });
      }
    }, 220);
  };

  return (
    <section
      id="balance"
      ref={sectionRef}
      className="animate-gentle-rise relative overflow-hidden rounded-[28px] bg-[#220d14] p-5 sm:p-6 ring-1 ring-[#d4af6a]/25 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)]"
      style={{ animationDelay: '160ms' }}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl sm:text-[26px] font-semibold leading-tight text-[#f7efe8]">
            Love Balance for Sri
          </h2>
          <p className="font-hindi mt-0.5 text-xs sm:text-[13px] text-[#d2c1b4]">
            तुम्हारे नाम कितना प्यार जमा है, अभी चेक करो
          </p>
        </div>
        <span className="text-xs text-[#d4af6a]/90 tabular-nums whitespace-nowrap shrink-0 pt-1">
          A/C · 2027
        </span>
      </div>

      {/* Prominent interactive readout area */}
      <div className="my-5 flex min-h-[144px] flex-col items-center justify-center rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(176,42,68,0.22)_0%,rgba(23,9,13,0.92)_75%)] px-4 py-6 text-center ring-1 ring-[#d4af6a]/20">
        {status === 'idle' && (
          <>
            <InfinityIcon className="h-9 w-9 text-[#d4af6a]/55" strokeWidth={1.5} />
            <p className="font-hindi mt-2.5 text-base text-[#f7efe8]/90">
              अपना अनमोल प्यार का बैलेंस जानने के लिए नीचे बटन दबाएँ
            </p>
          </>
        )}

        {status === 'checking' && (
          <>
            <div className="font-display text-4xl sm:text-5xl font-semibold text-[#f3dfb0] tabular-nums">
              {tickerText}
            </div>
            <p className="font-hindi mt-2 text-sm text-[#d2c1b4]">
              दिल का हिसाब गिना जा रहा है...
            </p>
          </>
        )}

        {status === 'unlimited' && (
          <div className="animate-gentle-rise flex flex-col items-center">
            <div className="animate-infinity-glow font-display text-[clamp(4.25rem,11vw,5.75rem)] leading-[0.82] font-semibold text-gold-gradient select-none">
              ∞
            </div>
            <div className="font-display mt-2 text-2xl sm:text-3xl font-semibold tracking-wide text-[#f7efe8]">
              Unlimited Love
            </div>
            <p className="font-hindi mt-1 text-sm text-[#f3dfb0]">
              अनंत प्यार — इसकी कोई गिनती या सीमा नहीं है
            </p>
          </div>
        )}
      </div>

      {/* Clean unboxed hairline summary rows once revealed */}
      {status === 'unlimited' && (
        <dl className="animate-gentle-rise mb-5 divide-y divide-[#d4af6a]/15 border-y border-[#d4af6a]/15 text-sm">
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="font-hindi text-[#d2c1b4]">वैधता (Validity)</dt>
            <dd className="font-hindi text-[#f7efe8] text-right">ज़िंदगी भर · Forever</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="font-hindi text-[#d2c1b4]">एक्सपायरी (Expiry)</dt>
            <dd className="font-hindi text-[#f7efe8] text-right">कभी नहीं · Never</dd>
          </div>
          <div className="flex items-center justify-between gap-4 py-2.5">
            <dt className="font-hindi text-[#d2c1b4]">भोलेनाथ की कृपा</dt>
            <dd className="font-hindi text-[#f3dfb0] text-right">हम दोनों हमेशा साथ</dd>
          </div>
        </dl>
      )}

      {/* Primary requested CTA button */}
      <button
        type="button"
        onClick={handleCheckBalance}
        disabled={status === 'checking'}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#e6c98e] via-[#d4af6a] to-[#c99b49] px-6 text-sm sm:text-[15px] font-semibold text-[#17090d] shadow-[0_10px_30px_-10px_rgba(212,175,106,0.6)] transition hover:brightness-105 active:scale-[0.98] disabled:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5e2ba] cursor-pointer whitespace-nowrap"
      >
        <Heart className="h-4 w-4 fill-[#b02a44] text-[#b02a44] shrink-0" />
        <span>
          {status === 'idle'
            ? 'Check Your Love Balance'
            : status === 'checking'
              ? 'Counting Unlimited Love...'
              : 'Send Unlimited Love Burst'}
        </span>
      </button>
    </section>
  );
}
