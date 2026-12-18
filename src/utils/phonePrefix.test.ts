import { initialPhoneValue, PHONE_PLACEHOLDER, PHONE_PREFIX } from './phonePrefix';

test('each page language starts the phone with its own country code', () => {
  expect(initialPhoneValue('es')).toBe('+506 ');
  expect(initialPhoneValue('en')).toBe('+1 ');
  expect(PHONE_PREFIX).toEqual({ en: '+1', es: '+506', de: '+49', fr: '+33', it: '+39', pt: '+55', he: '+972', hi: '+91', nl: '+31' });
});

test('each placeholder example uses the same country code as the prefix', () => {
  for (const [language, prefix] of Object.entries(PHONE_PREFIX)) {
    expect(PHONE_PLACEHOLDER[language as keyof typeof PHONE_PLACEHOLDER].startsWith(`${prefix} `)).toBe(true);
  }
});
