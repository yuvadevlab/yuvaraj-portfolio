/**
 * @file ReadingProgress.tsx
 * @description Fixed thin scroll reading progress bar for case-study pages.
 */

"use client";

import { useEffect, useState } from "react";
import { CASE_STUDY_LABELS } from "@/lib/ui-copy/case-studies";

/** Tracks vertical scroll progress cleanly with transform scaleX. */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="pf-progress-track"
      role="progressbar"
      aria-label={CASE_STUDY_LABELS.PROGRESS_ARIA}
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="pf-progress-bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}
