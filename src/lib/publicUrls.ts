// Los enlaces compartidos siempre deben abrir la app pública, no la vista previa.
export const PUBLIC_APP_ORIGIN = 'https://evento-en-vista-app.lovable.app';

export const getPublicEventUrl = (eventId: string) =>
  new URL(`/event/${encodeURIComponent(eventId)}`, PUBLIC_APP_ORIGIN).href;
