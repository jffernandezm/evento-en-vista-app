import { describe, expect, test } from 'bun:test';

// The browser-only export captures URL metadata at import time.
globalThis.window = { location: { href: 'https://example.com/' } } as unknown as Window & typeof globalThis;
const { readAuthCallback } = await import('../src/lib/authRecovery');

describe('password recovery callbacks', () => {
  test('recognizes recovery when the provider redirects to the home page', () => {
    expect(readAuthCallback('https://example.com/#type=recovery&access_token=test&refresh_token=test').recovery).toBe(true);
  });
  test('retains expired-link errors on the password reset page', () => {
    const callback = readAuthCallback('https://example.com/reset-password#error=access_denied&error_code=otp_expired');
    expect(callback.resetPage).toBe(true);
    expect(callback.errorCode).toBe('otp_expired');
  });
  test('recognizes code-based callbacks', () => {
    expect(readAuthCallback('https://example.com/reset-password?code=test').hasCredentials).toBe(true);
  });
  test('does not treat a normal sign-in as recovery', () => {
    expect(readAuthCallback('https://example.com/#type=signup').recovery).toBe(false);
  });
});