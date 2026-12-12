import { describe, expect, test } from 'bun:test';
import { getPublicEventUrl } from '../src/lib/publicUrls';

describe('Enlaces públicos de panoramas', () => {
  test('compartir usa la app publicada y no la vista previa ni localhost', () => {
    expect(getPublicEventUrl('abc-123')).toBe('https://evento-en-vista-app.lovable.app/event/abc-123');
  });
});
