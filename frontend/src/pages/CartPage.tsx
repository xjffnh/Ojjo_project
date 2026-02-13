import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { api } from "../api/axios";
import Footer from "../component/layout/footer";
import Header from "../component/layout/Header";
import Subscribe from "../component/layout/Subscribe";
import { resolveMediaUrl } from "../config/api";
import type { Cart } from "../interfaces/cart";
import styles from "./CartPage.module.css";

function toMoney(value: number | string): number {
  if (typeof value === "number") return value;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatPrice(value: number | string): string {
  return `${toMoney(value).toLocaleString("ru-RU")} T`;
}

function toImageUrl(image: string | null): string {
  return resolveMediaUrl(image);
}

export default function CartPage() {
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const navigate = useNavigate();

  const itemsCount = useMemo(() => cart?.total_items ?? 0, [cart]);

  const loadCart = async () => {
    try {
      setLoading(true);
      const response = await api.get<Cart>("/products/cart/");
      setCart(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadCart();
  }, []);

  const changeQuantity = async (itemId: number, quantity: number) => {
    try {
      setActionLoading(true);
      const response = await api.patch<Cart>("/products/cart/change/", {
        item_id: itemId,
        quantity,
      });
      setCart(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Could not update quantity");
    } finally {
      setActionLoading(false);
    }
  };

  const removeItem = async (itemId: number) => {
    try {
      setActionLoading(true);
      const response = await api.post<Cart>("/products/cart/remove/", {
        item_id: itemId,
      });
      setCart(response.data);
    } catch (error) {
      console.error(error);
      toast.error("Could not remove item");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <>
      <Header />
      <main className={styles.container}>

        {loading ? <div className={styles.centered}>Загрузка...</div> : null}

        {!loading && cart && cart.items.length === 0 ? (
          <div className={styles.empty}>В корзине нет товаров</div>
        ) : null}

        {!loading && cart && cart.items.length > 0 ? (
          <div className={styles.layout}>
            <section className={styles.items}>
              {cart.items.map((item) => (
                <article className={styles.item} key={item.id}>
                  <img
                    className={styles.image}
                    src={toImageUrl(item.image)}
                    alt={item.product_name}
                  />
                  <div className={styles.meta}>
                    <h3 className={styles.name}>{item.product_name}</h3>
                    <p className={styles.price}>Цена: {formatPrice(item.price)}</p>
                    <div className={styles.qty}>
                      <button
                        type="button"
                        disabled={actionLoading || item.quantity <= 1}
                        onClick={() => changeQuantity(item.id, Math.max(1, item.quantity - 1))}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        disabled={actionLoading}
                        onClick={() => changeQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <p className={styles.lineTotal}>{formatPrice(item.line_total)}</p>
                  <button
                    className={styles.remove}
                    type="button"
                    disabled={actionLoading}
                    onClick={() => removeItem(item.id)}
                  >
                    Удалить
                  </button>
                </article>
              ))}
            </section>

            <aside className={styles.summary}>
              <div className={styles.summaryRow}>
                <span>Товары</span>
                <strong>{itemsCount}</strong>
              </div>
              <div className={styles.summaryRow}>
                <span>Всего</span>
                <strong>{formatPrice(cart.total_price)}</strong>
              </div>

              <button
                className={styles.checkoutBtn}
                type="button"
                onClick={() => navigate("/checkout")}
                disabled={actionLoading}
              >
                Перейти к оформлению заказа
              </button>
            </aside>
          </div>
        ) : null}
      </main>
      <Subscribe />
      <Footer />
    </>
  );
}
