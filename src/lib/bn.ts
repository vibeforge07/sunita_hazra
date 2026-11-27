import { useState, useEffect } from 'react';

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(value: number | string): string {
  return String(value).replace(/[0-9]/g, (match) => BN_DIGITS[Number(match)]);
}

export function useGuestName(): string | null {
  const [guestName, setGuestName] = useState<string | null>(null);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const to = params.get('to');
      if (to) {
        const decoded = decodeURIComponent(to).trim();
        if (decoded.length > 0) {
          setGuestName(decoded.slice(0, 40));
        }
      }
    } catch {
      // In case of malformed URI encoding, ignore safely
    }
  }, []);

  return guestName;
}

