// FIX: Removed self-import of ProductCategory which was causing a conflict.
// FIX: Added full content for the types file, defining all necessary interfaces and enums for the application.

export enum ProductCategory {
  WomensWatches = "womens-watches",
  MensWatches = "mens-watches",
  NoseRings = "nose-rings",
  Bracelets = "bracelets",
  WomensSunglasses = "womens-sunglasses",
  MensSunglasses = "mens-sunglasses",
}

export interface Product {
  id: number;
  name: string;
  category: ProductCategory;
  price: number;
  description: string;
  imageUrl: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type View =
  | { type: 'home'; category?: ProductCategory }
  | { type: 'product'; data: Product }
  | { type: 'cart' }
  | { type: 'checkout' }
  | { type: 'admin-login' }
  | { type: 'admin-dashboard' }
  | { type: 'page'; data: Page };


export interface CustomerInfo {
    name: string;
    address: string;
    city: string;
    phone: string;
}

export type OrderStatus = 'pending' | 'shipped' | 'delivered' | 'cancelled';

export interface Order {
    id: string;
    date: number;
    customerInfo: CustomerInfo;
    items: CartItem[];
    status: OrderStatus;
    total: number;
    subtotal: number;
    shippingCost: number;
}

export interface ShippingTier {
    id: string;
    from: number;
    to: number | null;
    cost: number;
}

export interface Settings {
    minimumOrderValue: number;
    shippingTiers: ShippingTier[];
}

export interface MainNavLink {
    id: string;
    text: string;
    enabled: boolean;
    linkType: 'home' | 'categories' | 'page' | 'custom';
    pageId?: string;
    url?: string;
    isRemovable?: boolean;
}

export interface CategoryLink {
    id: string;
    text: string;
    enabled: boolean;
}

export interface HeaderSettings {
    storeName: string;
    logoSvg?: string;
    mainNavLinks: MainNavLink[];
    categoryLinks: CategoryLink[];
}

export type SocialLinkType = 'facebook' | 'twitter' | 'instagram' | 'whatsapp' | 'youtube' | 'telegram';

export interface SocialLink {
    id: SocialLinkType;
    url: string;
    enabled: boolean;
    iconSvg?: string;
}

export type FooterLinkType = 'page' | 'category' | 'custom';

export interface FooterLink {
    id: string;
    text: string;
    enabled: boolean;
    linkType: FooterLinkType;
    url?: string; // For custom links
    pageId?: string; // For page links
    categoryId?: ProductCategory; // For category links
}


export interface LinkColumn {
    id: string;
    title: string;
    links: FooterLink[];
}

export interface FooterSettings {
    description: string;
    copyrightText: string;
    logoSvg?: string;
    socialLinks: SocialLink[];
    linkColumns: LinkColumn[];
}

export interface Page {
    id: string;
    title: string;
    slug: string;
    content: string;
}

export interface User {
    id: string;
    email: string;
    password: string;
}

export interface AIValidationError {
    field: 'name' | 'city' | 'phone' | 'address' | 'general';
    message: string;
}

export interface AIValidationResult {
    isValid: boolean;
    errors: AIValidationError[];
}