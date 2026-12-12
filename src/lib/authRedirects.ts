// Keep email callbacks on the verified public app, never on a local dev host.
const AUTH_ORIGIN = 'https://evento-en-vista-app.lovable.app';

export function getAuthRedirectUrl(type: 'signup' | 'recovery'): string {
  return new URL(type === 'recovery' ? '/reset-password' : '/', AUTH_ORIGIN).href;
}