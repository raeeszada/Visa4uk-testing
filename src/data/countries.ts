export type Region = 'schengen' | 'middle-east' | 'asia' | 'long-haul';

export interface Country {
  slug: string; name: string; code: string; region: Region;
  price: number; days: number; types: string[];
}

export const regions: { id: Region; title: string; blurb: string }[] = [
  { id: 'schengen', title: 'Schengen countries', blurb: 'One visa, 29 European countries.' },
  { id: 'middle-east', title: 'Middle East', blurb: 'Gulf and Middle East destinations.' },
  { id: 'asia', title: 'Asia', blurb: 'From Turkey to Japan, tourist and business visas.' },
  { id: 'long-haul', title: 'USA, Canada and more', blurb: 'Popular long-haul destinations.' },
];

const c = (slug: string, name: string, code: string, region: Region, price: number, days: number,
  types = ['Tourist', 'Business', 'Family visit']): Country => ({ slug, name, code, region, price, days, types });

export const countries: Country[] = [
  c('france', 'France', 'fr', 'schengen', 85, 10), c('germany', 'Germany', 'de', 'schengen', 85, 12),
  c('italy', 'Italy', 'it', 'schengen', 85, 11), c('spain', 'Spain', 'es', 'schengen', 85, 10),
  c('netherlands', 'Netherlands', 'nl', 'schengen', 85, 9), c('greece', 'Greece', 'gr', 'schengen', 85, 13),
  c('portugal', 'Portugal', 'pt', 'schengen', 85, 12), c('switzerland', 'Switzerland', 'ch', 'schengen', 90, 14),
  c('uae', 'United Arab Emirates', 'ae', 'middle-east', 75, 4, ['Tourist 30 days', 'Tourist 60 days', 'Transit']),
  c('saudi-arabia', 'Saudi Arabia', 'sa', 'middle-east', 110, 5, ['Tourist', 'Umrah', 'Business']),
  c('qatar', 'Qatar', 'qa', 'middle-east', 55, 3), c('oman', 'Oman', 'om', 'middle-east', 60, 4),
  c('bahrain', 'Bahrain', 'bh', 'middle-east', 40, 5), c('jordan', 'Jordan', 'jo', 'middle-east', 50, 6),
  c('turkey', 'Turkey', 'tr', 'asia', 50, 3), c('malaysia', 'Malaysia', 'my', 'asia', 35, 7),
  c('thailand', 'Thailand', 'th', 'asia', 45, 8), c('singapore', 'Singapore', 'sg', 'asia', 30, 5),
  c('indonesia', 'Indonesia', 'id', 'asia', 40, 7), c('japan', 'Japan', 'jp', 'asia', 60, 10),
  c('india', 'India', 'in', 'asia', 55, 6), c('vietnam', 'Vietnam', 'vn', 'asia', 35, 5),
  c('usa', 'United States', 'us', 'long-haul', 160, 30, ['B1/B2 Visitor', 'ESTA', 'Student']),
  c('canada', 'Canada', 'ca', 'long-haul', 95, 28, ['Visitor', 'eTA', 'Student']),
  c('australia', 'Australia', 'au', 'long-haul', 130, 20, ['eVisitor', 'ETA', 'Visitor 600']),
  c('new-zealand', 'New Zealand', 'nz', 'long-haul', 150, 21, ['NZeTA', 'Visitor']),
  c('south-africa', 'South Africa', 'za', 'long-haul', 70, 15),
];

export const documents = [
  'Passport valid for 6+ months with 2 blank pages',
  'UK residence proof (BRP, share code or settled status)',
  'Recent passport photo (white background)',
  'Last 3 months of bank statements',
  'Flight and hotel booking',
  'Employer letter or student enrolment letter',
];

export const flag = (code: string, w = 80) => `https://flagcdn.com/w${w}/${code}.png`;

export function readyBy(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

export const findCountry = (slug?: string) => countries.find(x => x.slug === slug);
