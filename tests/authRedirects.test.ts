import { describe, expect, test } from 'bun:test';
import { getAuthRedirectUrl } from '../src/lib/authRedirects';

describe('Authentication email destinations', () => {
  test('confirmation returns to the published app instead of localhost', () => {
    expect(getAuthRedirectUrl('signup')).toBe('https://evento-en-vista-app.lovable.app/');
  });

  test('recovery returns directly to the published password form', () => {
    expect(getAuthRedirectUrl('recovery')).toBe('https://evento-en-vista-app.lovable.app/reset-password');
  });
});