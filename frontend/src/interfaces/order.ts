import type { MoneyValue } from "./cart";

export interface OrderItem {
  id: number;
  product: number | null;
  product_name: string;
  price: MoneyValue;
  image: string | null;
  quantity: number;
  line_total: MoneyValue;
}

export interface Order {
  id: number;
  user: number | null;
  session_key: string;
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  comment: string;
  delivery_address: string;
  status: "ожидание" | "оплачено" | "отправлено" | "завершено" | "отмена";
  subtotal: MoneyValue;
  total: MoneyValue;
  items: OrderItem[];
  created_at: string;
  updated_at: string;
}

export interface CheckoutPayload {
  email: string;
  phone: string;
  first_name: string;
  last_name: string;
  delivery_address: string;
  comment?: string;
}
