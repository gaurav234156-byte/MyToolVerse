"use client";

import * as React from "react";

type AdUnitProps = { slot?: string; className?: string };

declare global {
  interface Window {
    adsbygoogle?: Array<Record<string, unknown>>;
  }
}

/** Renders only when an AdSense ad-slot ID is configured in the deployment environment. */
export function AdUnit({ slot, className = "" }: AdUnitProps) {
  React.useEffect(() => {
    if (!slot) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ad blockers and unavailable ad scripts are normal; keep the page usable.
    }
  }, [slot]);

  if (!slot || !process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID) return null;
  return (
    <div className={`mytoolverse-ad overflow-hidden text-center ${className}`} aria-label="Advertisement">
      <span className="mb-1 block text-[10px] uppercase tracking-wider text-muted-foreground">Advertisement</span>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: 90 }}
        data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
