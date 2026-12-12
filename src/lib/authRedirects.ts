import { PUBLIC_APP_ORIGIN } from './publicUrls';

// Keep email callbacks on the verified public app, never on a local dev host.
export function getAuthRedirectUrl(type: 'signup' | 'recovery'): string {
  return new URL(type === 'recovery' ? '/reset-password' : '/', PUBLIC_APP_ORIGIN).href;
}