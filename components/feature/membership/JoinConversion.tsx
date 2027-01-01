'use client';

import { useEffect } from 'react';
import { GOOGLE_ADS } from '@/data/google-ads';

export const JOIN_SENT_KEY = 'wrfc-join-sent';

/** Tells Google Ads about a join form once, not on refreshes or direct visits. */
export default function JoinConversion() {
  useEffect(() => {
    try {
      if (!sessionStorage.getItem(JOIN_SENT_KEY)) return;
      sessionStorage.removeItem(JOIN_SENT_KEY);
    } catch {
      return;
    }

    const { tagId, joinLabel } = GOOGLE_ADS;
    const { gtag } = window as typeof window & { gtag?: (...args: unknown[]) => void };
    if (tagId && joinLabel) gtag?.('event', 'conversion', { send_to: `${tagId}/${joinLabel}` });
  }, []);

  return null;
}
