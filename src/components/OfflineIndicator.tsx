import { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';

export function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#220d14]/95 px-4 py-2 text-xs font-medium text-[#f5e2ba] ring-1 ring-[#d4af6a]/40 shadow-xl backdrop-blur-md whitespace-nowrap"
    >
      <WifiOff className="h-3.5 w-3.5 text-[#e6c98e] shrink-0" />
      <span>Offline Mode — Card stays saved</span>
    </div>
  );
}
