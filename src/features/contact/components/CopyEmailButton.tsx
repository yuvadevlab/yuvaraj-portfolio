/**
 * @file CopyEmailButton.tsx
 * @description Full-width micro-interaction button copying the profile email with inline confirmation.
 */

"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/constants/site";
import { CONTACT_COPY } from "@/lib/ui-copy/contact";

/** Copies the public portfolio email to the clipboard with transient visual feedback. */
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      className={`pf-copy-btn-full${copied ? " pf-copy-btn-done" : ""}`}
      onClick={handleCopy}
      aria-label={CONTACT_COPY.CHANNELS_COPY_ARIA}
    >
      {copied ? <Check size={16} /> : <Copy size={16} />}
      <span aria-live="polite">
        {copied ? CONTACT_COPY.CHANNELS_COPIED : CONTACT_COPY.CHANNELS_COPY}
      </span>
    </button>
  );
}
