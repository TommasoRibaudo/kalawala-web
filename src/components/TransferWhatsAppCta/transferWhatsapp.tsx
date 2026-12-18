import React from 'react';
import type { TransferPlace } from '../../services/BookingAnalytics.service';

/** The reservations line, where the WhatsApp bot quotes and books transfers. */
export const TRANSFER_WHATSAPP_NUMBER = '50684632276';

/** A wa.me link that opens the chat with the reader's request already typed. */
export function transferWhatsappUrl(prefill: string): string {
  return `https://wa.me/${TRANSFER_WHATSAPP_NUMBER}?text=${encodeURIComponent(prefill)}`;
}

export interface TransferQuote {
  from: TransferPlace;
  to: TransferPlace;
  /** yyyy-mm-dd, as a date input gives it. */
  date: string;
  /** yyyy-mm-dd; absent for a one-way trip. */
  returnDate?: string;
  /** How many people travel; MAX_PASSENGERS stands for that many or more. */
  passengers: number;
}

/** The last choice in the passengers list, shown and sent as "9+". */
export const MAX_PASSENGERS = 9;

export function passengersLabel(passengers: number): string {
  return passengers >= MAX_PASSENGERS ? `${MAX_PASSENGERS}+` : String(passengers);
}

/** Wording the message needs, from the page's transferCta messages. */
export interface TransferQuoteWords {
  places: Record<TransferPlace, string>;
  message: { intro: string; from: string; to: string; date: string; passengers: string; returnDate: string; oneWay: string };
}

/** "Friday, 9 January 2027" in the page language, read as a calendar date (no timezone shift). */
export function formatTransferDate(isoDate: string, locale: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(Date.UTC(y, m - 1, d)));
}

/**
 * The quote request the WhatsApp bot receives, one fact per line so it reads
 * the trip without asking again. The return leg runs the same route backwards.
 */
export function transferQuoteMessage(quote: TransferQuote, words: TransferQuoteWords, locale: string): string {
  const { places, message } = words;
  return [
    message.intro,
    `${message.from}: ${places[quote.from]}`,
    `${message.to}: ${places[quote.to]}`,
    `${message.date}: ${formatTransferDate(quote.date, locale)}`,
    quote.returnDate ? `${message.returnDate}: ${formatTransferDate(quote.returnDate, locale)}` : message.oneWay,
    `${message.passengers}: ${passengersLabel(quote.passengers)}`,
  ].join('\n');
}

export const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.8 14.04c-.24.68-1.42 1.3-1.95 1.35-.5.05-.97.23-3.27-.68-2.77-1.09-4.52-3.92-4.66-4.1-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2 .95-2.28.25-.27.54-.34.72-.34h.52c.17 0 .39-.06.61.46.23.54.77 1.88.84 2.01.07.14.11.29.02.47-.09.18-.14.29-.27.45-.14.16-.29.35-.41.47-.14.14-.28.28-.12.55.16.27.7 1.16 1.51 1.88 1.04.92 1.91 1.21 2.18 1.35.27.14.43.11.59-.07.16-.18.68-.79.86-1.07.18-.27.36-.23.61-.14.25.09 1.59.75 1.86.89.27.14.45.2.52.32.07.11.07.66-.17 1.33z" />
  </svg>
);
