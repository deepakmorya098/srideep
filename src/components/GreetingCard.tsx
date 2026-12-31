import { useState } from 'react';
import { Flame, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { triggerRomanticBurst } from './AmbientPetals';
import { playTempleBlessing } from '../utils/sound';

const HERO_BG_SRC = '/src/assets/images/new_year_hero_bg_1798726314399.jpg';
const DIYA_SRC = '/src/assets/images/bholenath_blessings_diya_1798726314758.jpg';

const WORRIES_2026 = ['सारी परेशानियाँ', 'हर चिंता', 'दूरी के पल', 'थकान और तनाव'];
const BLESSINGS_2027 = ['बेहिसाब खुशियाँ', 'अच्छी सेहत और फिटनेस', 'जल्दी मिलन', 'ज़िंदगी भर का साथ'];

interface GreetingCardProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export function GreetingCard({ soundEnabled, onToggleSound }: GreetingCardProps) {
  const [heroError, setHeroError] = useState(false);
  const [diyaError, setDiyaError] = useState(false);
  const [worriesReleased, setWorriesReleased] = useState(false);

  const handleReleaseWorries = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (!worriesReleased) {
      setWorriesReleased(true);
      playTempleBlessing(soundEnabled);
      triggerRomanticBurst({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        kind: 'gold',
        count: 34,
      });
    } else {
      setWorriesReleased(false);
    }
  };

  return (
    <article
      id="greeting"
      className="animate-gentle-rise relative overflow-hidden rounded-[28px] bg-[#220d14] ring-1 ring-[#d4af6a]/25 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.75)]"
    >
      {/* Hero Banner with measured contrast scrim */}
      <div className="relative h-56 sm:h-64 lg:h-72 w-full overflow-hidden">
        {!heroError ? (
          <img
            src={HERO_BG_SRC}
            alt="Candlelit burgundy velvet backdrop with warm golden fairy lights and falling crimson rose petals for New Year 2027"
            referrerPolicy="no-referrer"
            onError={() => setHeroError(true)}
            className="h-full w-full object-cover object-center"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(ellipse_at_top,#52182b_0%,#220d14_75%)]" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#220d14] via-[#220d14]/55 to-[#17090d]/35"
        />

        {/* Quiet top metadata line + sound toggle */}
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-6 pt-5 sm:px-8 sm:pt-6">
          <div className="flex items-center gap-2 text-xs sm:text-[13px] text-[#f1e1cf]/85 tracking-wide">
            <span>मेरी श्री के लिए</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">2026 — 2027</span>
          </div>
          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute chime sound' : 'Enable chime sound'}
            className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full bg-[#17090d]/55 text-[#f1e1cf] ring-1 ring-[#d4af6a]/30 backdrop-blur-sm transition hover:bg-[#17090d]/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer"
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4 opacity-75" />}
          </button>
        </div>

        {/* Display headline resting directly on dark measured scrim */}
        <div className="absolute inset-x-0 bottom-0 px-6 pb-5 sm:px-8 sm:pb-6">
          <h1
            className="font-display text-gold-gradient text-[clamp(2rem,4.4vw,3.25rem)] leading-[1.06] font-semibold tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Happy New Year 2027, My Wifie Sri
          </h1>
          <p className="font-hindi mt-2 text-base sm:text-lg text-[#f7efe8]/95">
            I Love You Too Much — मेरी प्रिये पार्वती, अर्धांगिनी जी
          </p>
        </div>
      </div>

      {/* Main Heartfelt Hindi Love Letter */}
      <div className="px-6 pt-5 pb-7 sm:px-8 sm:pt-6 sm:pb-8">
        <div className="font-hindi space-y-4 text-[17px] sm:text-[18.5px] leading-[1.9] text-[#f7efe8]/95 max-w-[62ch]">
          <p>
            मेरी प्यारी श्री, नए साल 2027 की दिल की गहराइयों से ढेर सारी शुभकामनाएँ। तुम मेरी ज़िंदगी की सबसे खूबसूरत दुआ हो — बस यही चाहता हूँ कि आप मेरे साथ यूँ ही ज़िंदगी भर साथ दें और हम दोनों हमेशा, हर जन्म साथ रहें।
          </p>
          <p>
            भोलेनाथ से बस यही एक अरदास है कि वह हमें जल्दी से जल्दी एक साथ कर दें, फिर कभी कोई दूरी न रहे। भगवान करे आपका यह नया साल और आने वाले जितने भी साल आएँ, हर दिन खुशियों से भरा हो — आप हमेशा मुस्कुराती रहें, एकदम फिट, तंदुरुस्त और खुशहाल रहें।
          </p>
          <p className="text-[#e6c98e]">
            और मेरी जान, साल 2026 के अंत के साथ आपकी सारी परेशानियाँ, सारे दुख और हर प्रॉब्लम यहीं खत्म हो जाएँ। आने वाला हर पल सिर्फ़ सुकून, प्यार और हमारे साथ का हो।
          </p>
        </div>

        {/* Hairline Divider */}
        <div className="my-6 h-px w-full bg-[#d4af6a]/20" />

        {/* Bholenath Blessing + 2026 to 2027 Release Interaction */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-[120px_1fr] sm:items-center">
          <div className="relative h-28 w-28 sm:h-[120px] sm:w-[120px] overflow-hidden rounded-2xl ring-1 ring-[#d4af6a]/30 shrink-0">
            {!diyaError ? (
              <img
                src={DIYA_SRC}
                alt="Traditional glowing brass diya with white jasmine flowers symbolizing Bholenath blessings"
                referrerPolicy="no-referrer"
                onError={() => setDiyaError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#2b111a] text-[#d4af6a]">
                <Flame className="h-8 w-8" />
              </div>
            )}
          </div>

          <div className="flex flex-col gap-3">
            <div>
              <h2 className="font-hindi text-lg font-normal text-[#f5e2ba]">
                {worriesReleased
                  ? 'हर हर महादेव — 2027 में सिर्फ़ खुशियाँ'
                  : 'भोलेनाथ के आशीर्वाद से नई शुरुआत'}
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-[#d2c1b4]">
                {worriesReleased
                  ? 'साल 2026 की हर मुश्किल अब बीती बात है। अब बस सेहत, मुस्कान और हमारे जल्दी मिलन की दुआ।'
                  : 'इस बटन को दबाकर 2026 की सारी परेशानियाँ यहीं विदा करें और 2027 की दुआएँ स्वीकार करें।'}
              </p>
            </div>

            {/* Clean unboxed list transitioning from 2026 worries to 2027 blessings */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13.5px] font-hindi">
              {(worriesReleased ? BLESSINGS_2027 : WORRIES_2026).map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2.5">
                  <span
                    className={
                      worriesReleased
                        ? 'text-[#f3dfb0] transition-all duration-500'
                        : 'text-[#d2c1b4]/75 line-through decoration-[#d94862]/60 transition-all duration-500'
                    }
                  >
                    {item}
                  </span>
                  {idx < 3 && (
                    <span aria-hidden="true" className="text-[#d4af6a]/45">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={handleReleaseWorries}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#381722] px-5 py-2.5 text-sm font-medium text-[#f5e2ba] ring-1 ring-[#d4af6a]/35 transition hover:bg-[#491e2c] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer whitespace-nowrap"
              >
                {worriesReleased ? (
                  <>
                    <RotateCcw className="h-4 w-4 shrink-0" />
                    <span>फिर से दुआ देखें</span>
                  </>
                ) : (
                  <>
                    <Flame className="h-4 w-4 shrink-0 text-[#e6c98e]" />
                    <span>2026 की सारी परेशानियाँ छोड़ें</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Letter sign-off */}
        <div className="mt-7 flex items-baseline justify-between border-t border-[#d4af6a]/15 pt-4 text-sm text-[#d2c1b4]">
          <span className="font-hindi text-[15px] text-[#f7efe8]/90">हमेशा तुम्हारा, सिर्फ़ तुम्हारा</span>
          <span className="font-display italic text-lg text-[#d4af6a]">With endless love</span>
        </div>
      </div>
    </article>
  );
}
