export interface PeachyWPProduct {
  id: string;
  wooId?: number;
  title: string;
  category: 'calligraphy' | 'botanical' | 'textured' | 'portraits' | 'resin';
  categoryLabel: string;
  pricePKR: number;
  priceUSD: number;
  dimensions: string;
  description: string;
  story: string;
  materials: string[];
  image: string;
  inStock: boolean;
  leadTime: string;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  permalink?: string;
}

export interface PeachyWPData {
  themeUrl?: string;
  siteUrl?: string;
  siteName?: string;
  ajaxUrl?: string;
  wooActive?: boolean;
  cartUrl?: string;
  checkoutUrl?: string;
  shopUrl?: string;
  currency?: 'PKR' | 'USD';
  products?: PeachyWPProduct[];
}

declare global {
  interface Window {
    PEACHY_WP_DATA?: PeachyWPData;
  }
}

export function resolveAssetUrl(path: string): string {
  if (!path) return path;
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('blob:') ||
    path.startsWith('data:')
  ) {
    return path;
  }

  const wpThemeUrl =
    typeof window !== 'undefined' ? window.PEACHY_WP_DATA?.themeUrl : undefined;

  if (wpThemeUrl) {
    const cleanBase = wpThemeUrl.replace(/\/$/, '');
    if (path.startsWith('/assets/aistudio/')) {
      return `${cleanBase}/public${path}`;
    }
    if (path.startsWith('/')) {
      return `${cleanBase}${path}`;
    }
    return `${cleanBase}/${path}`;
  }

  return path;
}
