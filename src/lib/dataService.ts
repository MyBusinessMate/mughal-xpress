export interface CentralDish {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription?: string;
  price: string;
  category: string;
  category_id: string;
  display_order: number;
  is_featured: number;
  is_visible: number;
  categorySlug?: string;
  image?: string;
  isVeg?: boolean;
  isAvailable?: boolean;
  isSignature?: boolean;
  isPopular?: boolean;
  spiceLevel?: string;
  tags?: string[];
  [key: string]: unknown;
}

export interface CentralCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  order?: number;
  display_order: number;
  is_visible: number;
  [key: string]: unknown;
}
