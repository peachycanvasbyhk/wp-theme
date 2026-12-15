export type Currency = 'PKR' | 'USD';

export type ArtCategory = 'all' | 'calligraphy' | 'botanical' | 'textured' | 'portraits' | 'resin';

export interface Product {
  id: string;
  title: string;
  category: ArtCategory;
  categoryLabel: string;
  pricePKR: number;
  priceUSD: number;
  dimensions: string; // e.g. '36" x 48"'
  description: string;
  story: string;
  materials: string[];
  image: string;
  detailImage?: string;
  inStock: boolean;
  leadTime: string;
  rating: number;
  reviewsCount: number;
  featured: boolean;
  availableSizes: {
    label: string;
    dimensions: string;
    priceMultiplier: number;
  }[];
}

export interface FrameOption {
  id: string;
  name: string;
  priceAddonPKR: number;
  priceAddonUSD: number;
  colorHex: string;
  borderColor: string;
}

export interface CartItem {
  id: string; // unique item instance id
  productId: string;
  title: string;
  image: string;
  sizeLabel: string;
  dimensions: string;
  frameName: string;
  frameId: string;
  unitPricePKR: number;
  unitPriceUSD: number;
  quantity: number;
  customNotes?: string;
}

export interface CustomCommissionState {
  artStyle: string;
  size: string;
  orientation: 'portrait' | 'landscape' | 'square';
  palette: string;
  embellishments: string[];
  frame: string;
  referenceImage?: string;
  customDimensions?: string;
  personalNotes: string;
  clientName: string;
  clientPhone: string;
  clientEmail: string;
  clientCity: string;
}
