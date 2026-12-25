export type Language = 'hi' | 'en';

export type CategoryKey =
  | 'all'
  | 'jewellery'
  | 'party'
  | 'printed'
  | 'sarees'
  | 'lehengas'
  | 'suits'
  | 'pashmina'
  | 'cotton';

export type ProductCategory = Exclude<CategoryKey, 'all'>;

export interface LocalizedText {
  hi: string;
  en: string;
}

export interface ProductSizeOption {
  /** Short code displayed on size chip, e.g. S, M, L, XL */
  code: string;
  /** Optional localized short label for button chip (used for stitching options) */
  shortLabel?: LocalizedText;
  /** Full value shown in cart & WhatsApp order message */
  label: LocalizedText;
}

export interface Product {
  id: string;
  sku: string;
  category: ProductCategory;
  /** Optional localized category display override on product card & quick view */
  categoryLabel?: LocalizedText;
  imageUrl: string;
  /** Optional ordered gallery URLs for swipeable product carousels */
  images?: string[];
  /** 'contain' guarantees full-length framing without cropping heads or hems */
  imageFit?: 'cover' | 'contain';
  price: number;
  mrp?: number;
  badge?: LocalizedText;
  badgeTone?: 'gold' | 'maroon';
  title: LocalizedText;
  description: LocalizedText;
  isFreeSizeSaree?: boolean;
  isUnstitchedSet?: boolean;
  sizes: ProductSizeOption[];
  defaultSizeCode: string;
  details: {
    fabric: LocalizedText;
    work: LocalizedText;
    includes: LocalizedText;
    occasion: LocalizedText;
    care: LocalizedText;
  };
}

export interface CartItem {
  key: string; // `${productId}__${sizeCode}`
  productId: string;
  sizeCode: string;
  quantity: number;
}

export interface CustomerDetails {
  name: string;
  address: string;
}
