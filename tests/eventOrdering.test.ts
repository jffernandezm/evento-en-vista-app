import { describe, expect, test } from 'bun:test';
import { compareEventsByDate } from '../src/lib/eventFilters';
import { EventType } from '../src/types/event';

const now = new Date(2026, 11, 12, 12);
const event = (id: string, start_date: string | null, end_date: string | null, distanceKm?: number): EventType => ({
  id,
  title: id,
  shortDescription: '',
  fullDescription: '',
  dates: '',
  distance: '',
  price: 'Gratis',
  imageUrl: '',
  images: [],
  address: '',
  contactInfo: '',
  category: 'upcoming',
  start_date: start_date ?? undefined,
  end_date: end_date ?? undefined,
  distanceKm,
});

describe('Orden principal de panoramas', () => {
  test('una fecha más próxima aparece antes aunque el otro panorama esté más cerca', () => {
    const sooner = event('Próximo', '2026-12-13', null, 50);
    const nearer = event('Cercano', '2026-12-20', null, 1);
    expect([nearer, sooner].sort((a, b) => compareEventsByDate(a, b, now)).map(e => e.id)).toEqual(['Próximo', 'Cercano']);
  });

  test('un panorama en curso cuenta como hoy', () => {
    const ongoing = event('En curso', '2026-12-10', '2026-12-14');
    const tomorrow = event('Mañana', '2026-12-13', null);
    expect([tomorrow, ongoing].sort((a, b) => compareEventsByDate(a, b, now)).map(e => e.id)).toEqual(['En curso', 'Mañana']);
  });

  test('los panoramas terminados y sin fecha quedan después de los próximos', () => {
    const past = event('Terminado', '2026-12-01', '2026-12-02');
    const undated = event('Sin fecha', null, null);
    const upcoming = event('Próximo', '2026-12-13', null);
    expect([undated, past, upcoming].sort((a, b) => compareEventsByDate(a, b, now)).map(e => e.id)).toEqual(['Próximo', 'Terminado', 'Sin fecha']);
  });

  test('los panoramas terminados se ordenan del más reciente al más antiguo', () => {
    const recent = event('Reciente', '2026-10-30', null);
    const older = event('Antiguo', '2026-10-09', '2026-10-11');
    expect([older, recent].sort((a, b) => compareEventsByDate(a, b, now)).map(e => e.id)).toEqual(['Reciente', 'Antiguo']);
  });

  test('la cercanía desempata panoramas de la misma fecha', () => {
    const near = event('Cercano', '2026-12-13', null, 2);
    const far = event('Lejano', '2026-12-13', null, 20);
    expect([far, near].sort((a, b) => compareEventsByDate(a, b, now)).map(e => e.id)).toEqual(['Cercano', 'Lejano']);
  });
});
