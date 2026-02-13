export type MoneyValue = number | string;

export interface CartItem {
  id: number;
  product: number;
  product_name: string;
  price: MoneyValue;
  image: string | null;
  quantity: number;
  line_total: MoneyValue;
}

export interface Cart {
  id: number;
  session_key: string;
  items: CartItem[];
  total_items: number;
  total_price: MoneyValue;
}
