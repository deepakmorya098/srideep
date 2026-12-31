import { useState } from 'react';
import { Download, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#381722] px-3.5 text-xs sm:text-sm font-medium text-[#f5e2ba] ring-1 ring-[#d4af6a]/35 transition hover:bg-[#491e2c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="h-3.5 w-3.5 shrink-0" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#381722] px-3.5 text-xs sm:text-sm font-medium text-[#f5e2ba] ring-1 ring-[#d4af6a]/35 transition hover:bg-[#491e2c] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#d4af6a] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="h-3.5 w-3.5 shrink-0" />
          <span>Add App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
            <div className="relative w-full max-w-sm rounded-3xl bg-[#220d14] p-6 text-[#f7efe8] ring-1 ring-[#d4af6a]/35 shadow-2xl">
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close instructions"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#381722] text-[#f5e2ba] hover:bg-[#491e2c] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-display text-2xl font-semibold text-[#f5e2ba]">
                Save to Home Screen
              </h3>
              <p className="font-hindi mt-2 text-sm leading-relaxed text-[#f7efe8]/90">
                1. नीचे Safari के <strong>Share</strong> बटन पर टैप करें।<br />
                2. नीचे स्क्रॉल करके <strong>Add to Home Screen</strong> चुनें।
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[44px] w-full rounded-full bg-[#b02a44] text-sm font-medium text-[#fffaf5] transition hover:bg-[#c8324e] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
