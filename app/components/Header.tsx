"use client";

import { useEffect, useState } from "react";

export default function Header() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)]/85 backdrop-blur-md border-b border-[var(--border)]">
      <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-md bg-[var(--brand-deep)] flex items-center justify-center text-white font-bold text-[11px] font-[family-name:var(--font-display)]">
            PK
          </div>
          <span className="text-[13px] font-semibold tracking-tight text-[var(--text-primary)]">
            ProKitchens
          </span>
          <span className="hidden sm:inline text-[13px] text-[var(--text-muted)]">
            / Chronologie de lancement
          </span>
        </div>
        <span className="text-[11px] font-semibold tabular-nums text-[var(--text-muted)] tracking-wide">
          {Math.round(progress * 100)}%
        </span>
      </div>
      {/* Progress rail */}
      <div className="h-[2px] bg-[var(--border)]">
        <div
          className="h-full bg-gradient-to-r from-[var(--brand-deep)] via-[#E08A4F] to-[#C9503C]"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
    </header>
  );
}
