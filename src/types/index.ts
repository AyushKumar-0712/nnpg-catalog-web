export interface Product {
  id: string;
  name: string;
  description: string;
  listing_price: number;
  sales_price: number; // netPrice
  discount: number;
  image_url: string | null;
  category_id: string;
  order_index: number;
  unit: string;
}

export interface Category {
  id: string;
  name: string;
  company_id: string;
  description: string | null;
  image_url: string | null;
  product_count: number;
}

export interface CartItem {
  id: string; // usually same as productId
  productId: string;
  productName: string;
  netPrice: number;
  listingPrice: number;
  imageUrl: string | null;
  unit: string;
  quantity: number;
}

export interface Company {
  id: string;
  name: string;
}
