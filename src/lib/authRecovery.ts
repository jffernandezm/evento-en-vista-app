// Capture the callback before the auth client finishes consuming its URL.
export function readAuthCallback(url: string) {
  const location = new URL(url);
  const hash = new URLSearchParams(location.hash.slice(1));
  const query = location.searchParams;
  const get = (name: string) => hash.get(name) ?? query.get(name);
  return {
    recovery: get('type') === 'recovery',
    resetPage: location.pathname === '/reset-password',
    hasCredentials: Boolean((get('access_token') && get('refresh_token')) || get('code') || get('token_hash')),
    error: get('error_description') || get('error_code') || get('error'),
    errorCode: get('error_code'),
  };
}

export const initialAuthCallback = readAuthCallback(window.location.href);