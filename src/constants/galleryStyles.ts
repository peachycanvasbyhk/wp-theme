export type StudioWallThemeId = 'linen' | 'alabaster' | 'sage' | 'terracotta' | 'charcoal';
export type ThinFrameThemeId = 'gold' | 'obsidian' | 'oak';

export interface StudioWallTheme {
  id: StudioWallThemeId;
  label: string;
  bgHex: string;
  swatchHex: string;
  wallOverlay: string;
  shadowRgba: string;
}

export interface ThinFrameTheme {
  id: ThinFrameThemeId;
  label: string;
  frameHex: string;
  bevelHex: string;
  swatchHex: string;
}

export const STUDIO_WALL_THEMES: StudioWallTheme[] = [
  {
    id: 'linen',
    label: 'Warm Linen',
    bgHex: '#F3ECE2',
    swatchHex: '#E9DDD0',
    wallOverlay: 'linear-gradient(160deg, rgba(255,255,255,0.35) 0%, rgba(43,26,18,0.06) 100%)',
    shadowRgba: 'rgba(35, 22, 14, 0.28)',
  },
  {
    id: 'alabaster',
    label: 'Gallery White',
    bgHex: '#FAF8F4',
    swatchHex: '#FAF8F4',
    wallOverlay: 'linear-gradient(160deg, rgba(255,255,255,0.5) 0%, rgba(180,165,148,0.09) 100%)',
    shadowRgba: 'rgba(35, 22, 14, 0.22)',
  },
  {
    id: 'sage',
    label: 'Muted Sage',
    bgHex: '#DCE2D7',
    swatchHex: '#CFD8C9',
    wallOverlay: 'linear-gradient(160deg, rgba(255,255,255,0.22) 0%, rgba(30,40,28,0.12) 100%)',
    shadowRgba: 'rgba(22, 30, 20, 0.30)',
  },
  {
    id: 'terracotta',
    label: 'Peachy Plaster',
    bgHex: '#E8CFC1',
    swatchHex: '#E8A08A',
    wallOverlay: 'linear-gradient(160deg, rgba(255,244,238,0.26) 0%, rgba(80,38,24,0.10) 100%)',
    shadowRgba: 'rgba(54, 24, 16, 0.30)',
  },
  {
    id: 'charcoal',
    label: 'Atelier Charcoal',
    bgHex: '#2B221E',
    swatchHex: '#2B1A12',
    wallOverlay: 'radial-gradient(circle at 50% 35%, rgba(255,235,205,0.14) 0%, rgba(12,8,6,0.45) 100%)',
    shadowRgba: 'rgba(0, 0, 0, 0.58)',
  },
];

export const THIN_FRAME_THEMES: ThinFrameTheme[] = [
  {
    id: 'gold',
    label: 'Thin Brass Gold',
    frameHex: '#C9A86A',
    bevelHex: '#9E7F43',
    swatchHex: '#C9A86A',
  },
  {
    id: 'obsidian',
    label: 'Thin Matte Black',
    frameHex: '#221712',
    bevelHex: '#0F0907',
    swatchHex: '#221712',
  },
  {
    id: 'oak',
    label: 'Thin Nordic Oak',
    frameHex: '#D1B193',
    bevelHex: '#B28F6E',
    swatchHex: '#D1B193',
  },
];

export function getStudioWallTheme(id: StudioWallThemeId): StudioWallTheme {
  return STUDIO_WALL_THEMES.find((w) => w.id === id) || STUDIO_WALL_THEMES[0];
}

export function getThinFrameTheme(id: ThinFrameThemeId): ThinFrameTheme {
  return THIN_FRAME_THEMES.find((f) => f.id === id) || THIN_FRAME_THEMES[0];
}
