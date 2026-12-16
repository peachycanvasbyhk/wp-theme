export type StudioWallThemeId = 'linen' | 'alabaster' | 'sage' | 'terracotta' | 'charcoal';
export type ThinFrameThemeId =
  | '24k-gold'
  | 'obsidian-black'
  | 'nordic-oak'
  | 'walnut-espresso'
  | 'rose-copper'
  | 'gallery-ivory'
  | 'frameless-wrap';
export type FrameProfileSizeId = 'slim' | 'classic' | 'statement' | 'gallery-mat';
export type CardViewModeId = 'front' | 'perspective' | 'detail';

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
  shortLabel: string;
  frameHex: string;
  bevelHex: string;
  swatchHex: string;
  isFrameless?: boolean;
}

export interface FrameProfileSize {
  id: FrameProfileSizeId;
  label: string;
  widthMetric: string;
  cardPaddingPx: number;
  modalPaddingPx: number;
  matPaddingPx: number;
  webglThickness: number;
}

export const STUDIO_WALL_THEMES: StudioWallTheme[] = [
  {
    id: 'linen',
    label: 'Warm Linen',
    bgHex: '#F3ECE2',
    swatchHex: '#E9DDD0',
    wallOverlay: 'linear-gradient(160deg, rgba(255,255,255,0.42) 0%, rgba(43,26,18,0.06) 100%)',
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
    id: '24k-gold',
    label: '24K Champagne Gold',
    shortLabel: 'Gold',
    frameHex: '#C9A86A',
    bevelHex: '#9A793F',
    swatchHex: '#C9A86A',
  },
  {
    id: 'obsidian-black',
    label: 'Matte Obsidian Black',
    shortLabel: 'Black',
    frameHex: '#221712',
    bevelHex: '#0D0806',
    swatchHex: '#221712',
  },
  {
    id: 'nordic-oak',
    label: 'Natural Nordic Oak',
    shortLabel: 'Oak',
    frameHex: '#D5B596',
    bevelHex: '#AE8A67',
    swatchHex: '#D5B596',
  },
  {
    id: 'walnut-espresso',
    label: 'Walnut Espresso Wood',
    shortLabel: 'Walnut',
    frameHex: '#593A27',
    bevelHex: '#372115',
    swatchHex: '#593A27',
  },
  {
    id: 'rose-copper',
    label: 'Peachy Satin Bronze',
    shortLabel: 'Peach Gold',
    frameHex: '#D98F79',
    bevelHex: '#B26752',
    swatchHex: '#D98F79',
  },
  {
    id: 'gallery-ivory',
    label: 'Crisp Gallery Ivory',
    shortLabel: 'Ivory',
    frameHex: '#F3ECE2',
    bevelHex: '#CABBA7',
    swatchHex: '#F3ECE2',
  },
  {
    id: 'frameless-wrap',
    label: 'Frameless Canvas Wrap',
    shortLabel: 'Wrap',
    frameHex: 'transparent',
    bevelHex: 'transparent',
    swatchHex: '#EFE8DC',
    isFrameless: true,
  },
];

export const FRAME_PROFILE_SIZES: FrameProfileSize[] = [
  {
    id: 'slim',
    label: 'Slim Float',
    widthMetric: '1.5cm',
    cardPaddingPx: 4,
    modalPaddingPx: 5,
    matPaddingPx: 0,
    webglThickness: 0.026,
  },
  {
    id: 'classic',
    label: 'Classic Atelier',
    widthMetric: '3.0cm',
    cardPaddingPx: 8,
    modalPaddingPx: 10,
    matPaddingPx: 0,
    webglThickness: 0.048,
  },
  {
    id: 'statement',
    label: 'Deep Statement',
    widthMetric: '4.5cm',
    cardPaddingPx: 12,
    modalPaddingPx: 15,
    matPaddingPx: 0,
    webglThickness: 0.072,
  },
  {
    id: 'gallery-mat',
    label: 'Box + Cream Mat',
    widthMetric: 'Box Mat',
    cardPaddingPx: 7,
    modalPaddingPx: 9,
    matPaddingPx: 12,
    webglThickness: 0.056,
  },
];

export function getStudioWallTheme(id: StudioWallThemeId): StudioWallTheme {
  return STUDIO_WALL_THEMES.find((w) => w.id === id) || STUDIO_WALL_THEMES[0];
}

export function getThinFrameTheme(id: ThinFrameThemeId): ThinFrameTheme {
  return THIN_FRAME_THEMES.find((f) => f.id === id) || THIN_FRAME_THEMES[0];
}

export function getFrameProfileSize(id: FrameProfileSizeId): FrameProfileSize {
  return FRAME_PROFILE_SIZES.find((p) => p.id === id) || FRAME_PROFILE_SIZES[0];
}
