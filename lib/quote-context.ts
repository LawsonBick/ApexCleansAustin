export const quoteServices = {
  'window-cleaning': 'Window cleaning',
  'pressure-washing': 'Pressure washing',
  'solar-panel-cleaning': 'Solar panel cleaning',
  'multiple-services': 'Multiple services',
} as const;

export type QuoteService = keyof typeof quoteServices;
export type QuoteContext = { service?: QuoteService; city?: string };

// Only published service areas enter URLs or analytics; never a customer's address.
export const quoteCities: Record<string, string> = {
  spicewood: 'Spicewood', lakeway: 'Lakeway', 'bee-cave': 'Bee Cave', austin: 'Austin',
  'marble-falls': 'Marble Falls', 'dripping-springs': 'Dripping Springs',
  'lago-vista': 'Lago Vista', 'horseshoe-bay': 'Horseshoe Bay', briarcliff: 'Briarcliff',
  'point-venture': 'Point Venture', jonestown: 'Jonestown', 'cedar-park': 'Cedar Park',
  leander: 'Leander', 'west-lake-hills': 'West Lake Hills', kingsland: 'Kingsland',
};

export function isQuoteService(value: string | null | undefined): value is QuoteService {
  return !!value && Object.hasOwn(quoteServices, value);
}

export function readQuoteContext(params: URLSearchParams): QuoteContext {
  const service = params.get('service');
  const city = params.get('city');
  return {
    ...(isQuoteService(service) ? { service } : {}),
    ...(city && Object.hasOwn(quoteCities, city) ? { city } : {}),
  };
}

export function quoteHref({ service, city }: QuoteContext = {}) {
  const params = new URLSearchParams();
  if (isQuoteService(service)) params.set('service', service);
  if (city && Object.hasOwn(quoteCities, city)) params.set('city', city);
  return `/contact${params.size ? `?${params}` : ''}#quote`;
}

export function contextForPath(path: string): QuoteContext {
  const [section, slug] = path.split('/').filter(Boolean);
  if (section === 'services' && isQuoteService(slug)) return { service: slug };
  if (section === 'service-areas' && Object.hasOwn(quoteCities, slug || '')) return { city: slug };
  return {};
}

export function analyticsService(value: string) {
  return Object.entries(quoteServices).find(([, label]) => label === value)?.[0] || 'unspecified';
}
