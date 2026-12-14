export type CategoryId =
  | 'all'
  | 'whole-cakes'
  | 'tarts-slices'
  | 'viennoiserie'
  | 'gift-boxes'
  | 'beverages';

export type IllustrationKey =
  | 'shio-pan'
  | 'matcha-basque'
  | 'financier-box'
  | 'thai-tea-coldbrew';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  servings: string;
}

export interface Product {
  id: string;
  name: string;
  englishName: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  tagline: string;
  description: string;
  ingredients: string[];
  allergens: string;
  leadTimeNote: string;
  image?: string;
  illustration?: IllustrationKey;
  highlightTag?: string;
  supportsInscription: boolean;
  variants: ProductVariant[];
}

export interface CartItem {
  cartItemId: string;
  productId: string;
  productName: string;
  image?: string;
  illustration?: IllustrationKey;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
  inscription?: string;
  includeCandles?: boolean;
  kitchenNote?: string;
}

export type DeliveryMethod = 'delivery' | 'pickup';
export type PaymentMethod = 'promptpay' | 'cod';
export type OrderStatus = 'confirmed' | 'baking' | 'ready' | 'completed';

export interface Order {
  orderNumber: string;
  createdAt: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  deliveryMethod: DeliveryMethod;
  deliverySlot: string;
  paymentMethod: PaymentMethod;
  customer: {
    name: string;
    phone: string;
    address?: string;
    postalCode?: string;
  };
}
