export type AssetFormat = 'avif' | 'webp' | 'jpeg' | 'png' | 'mp4' | 'webm';

export interface MediaSlot {
  key: string;
  role: 'hero-video' | 'hero-poster' | 'gallery-photo' | 'room-photo' | 'experience-photo' | 'about-photo' | 'og-image' | 'thumbnail';
  src: string;
  isPlaceholder: boolean;
  altKey: string;
  spec: {
    width: number;
    height: number;
    aspectRatio: string;
    maxWeightBytes: number;
    allowedFormats: AssetFormat[];
    durationMs?: number;
  };
}

export function countPlaceholders(slots: Record<string, MediaSlot>): number {
  return Object.values(slots).filter((slot) => slot.isPlaceholder).length;
}
