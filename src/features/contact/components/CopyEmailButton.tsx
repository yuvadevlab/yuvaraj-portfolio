/**
 * @file CopyEmailButton.tsx
 * @description Micro-interaction button copying yuva.devlab@gmail.com with inline confirmation.
 */

"use client";

import { useState } from "react";
import { Button } from "@yuva-devlab/ui";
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
    <Button
      type="button"
      variant="outline"
      size="sm"
      className={`pf-copy-btn${copied ? " pf-copy-btn-done" : ""}`}
      onClick={handleCopy}
      aria-label={CONTACT_COPY.CHANNELS_COPY_ARIA}
    >
      {copied ? <Check size={13} /> : <Copy size={13} />}
      <span>{copied ? CONTACT_COPY.CHANNELS_COPIED : CONTACT_COPY.CHANNELS_COPY}</span>
    </Button>
  );
}
