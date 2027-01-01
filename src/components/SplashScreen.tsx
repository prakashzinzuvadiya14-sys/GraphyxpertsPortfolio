import { useEffect, useState } from 'react';
import { AGENCY_NAME } from '../data/portfolio';

const SESSION_KEY = 'graphyxperts_splash_seen';

export function SplashScreen() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return false;
      }
      return sessionStorage.getItem(SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!visible) return;
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }

    const exitTimer = window.setTimeout(() => {
      setExiting(true);
    }, 700);

    const unmountTimer = window.setTimeout(() => {
      setVisible(false);
    }, 1050);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(unmountTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      role="status"
      aria-label="Loading Graphyxperts"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#071326] via-[#091830] to-[#040B18] transition-all duration-350 ease-out ${
        exiting ? 'pointer-events-none opacity-0 -translate-y-2' : 'opacity-100 translate-y-0'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-64 w-64 rounded-full bg-blue-600/20 blur-3xl"
      />

      <div className="relative flex flex-col items-center gap-5 px-6">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="h-3.5 w-3.5 rotate-45 rounded-xs bg-gradient-to-tr from-blue-600 to-sky-300 shadow-[0_0_16px_rgba(96,165,250,0.75)]"
          />
          <span className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {AGENCY_NAME}
          </span>
        </div>

        <div className="h-[2px] w-44 overflow-hidden rounded-full bg-[#1C355C]">
          <div className="splash-bar-fill h-full w-full bg-gradient-to-r from-blue-600 via-sky-300 to-blue-400 shadow-[0_0_10px_rgba(125,211,252,0.7)]" />
        </div>
      </div>
    </div>
  );
}
