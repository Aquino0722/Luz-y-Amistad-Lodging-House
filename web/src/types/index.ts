export interface JsonLd {
  '@context': string;
  '@type': string;
  [key: string]: unknown;
}

export type ReservationStatus =
  | 'created'
  | 'unavailable'
  | 'duplicate'
  | 'conflict'
  | 'invalid';

export type AdminRole = 'anon' | 'authenticated' | 'admin';
