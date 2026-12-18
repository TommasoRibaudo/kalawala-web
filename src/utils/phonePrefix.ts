import type { BookingLanguage } from '../services/BookingApi.service';

/**
 * The country code the checkout phone field starts with, by page language: the
 * country most guests reading that language call from. Guests from elsewhere
 * just type over it. The API needs a leading "+" and a country code, and
 * guests who were not shown one often typed a local number and got an error.
 */
export const PHONE_PREFIX: Record<BookingLanguage, string> = {
  en: '+1',
  es: '+506',
  de: '+49',
  fr: '+33',
  it: '+39',
  pt: '+55',
  he: '+972',
  hi: '+91',
  nl: '+31',
};

/** An example number in the same country, shown once the field is cleared. */
export const PHONE_PLACEHOLDER: Record<BookingLanguage, string> = {
  en: '+1 555 123 4567',
  es: '+506 8888 8888',
  de: '+49 151 23456789',
  fr: '+33 6 12 34 56 78',
  it: '+39 312 345 6789',
  pt: '+55 11 91234 5678',
  he: '+972 50 123 4567',
  hi: '+91 98765 43210',
  nl: '+31 6 12345678',
};

/** The value the phone field starts with: the prefix and a space, ready to type after. */
export function initialPhoneValue(language: BookingLanguage): string {
  return `${PHONE_PREFIX[language]} `;
}
