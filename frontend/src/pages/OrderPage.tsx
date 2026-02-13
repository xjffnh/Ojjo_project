import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { api } from "../api/axios";
import Footer from "../component/layout/footer";
import Header from "../component/layout/Header";
import Subscribe from "../component/layout/Subscribe";
import { resolveMediaUrl } from "../config/api";
import type { Order } from "../interfaces/order";
import styles from "./OrderPage.module.css";

function toMoney(value: number | string): number {
  if (typeof value === "number") return value;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatPrice(value: number | string): string {
  return `${toMoney(value).toLocaleString("ru-RU")} T`;
}

function imageUrl(image: string | null): string {
  return resolveMediaUrl(image);
}

export default function OrderPage() {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError("Invalid order id");
      setLoading(false);
      return;
    }

    const loadOrder = async () => {
      try {
        setLoading(true);
        const response = await api.get<Order>(`/products/orders/${id}/`);
        setOrder(response.data);
      } catch {
        setError("Could not load order");
      } finally {
        setLoading(false);
      }
    };

    void loadOrder();
  }, [id]);

  return (
    <>
      <Header />
      <main className={styles.container}>
        {loading ? <div className={styles.loading}>Загрузка заказа...</div> : null}

        {!loading && error ? <div className={styles.error}>{error}</div> : null}

        {!loading && !error && order ? (
          <>
            <h1 className={styles.title}>Заказ №{order.id}</h1>

            <section className={styles.meta}>
              <p>Статус: {order.status}</p>
              <p>Email: {order.email}</p>
              <p>Номер телефона: {order.phone}</p>
              <p>
                Получатель: {order.first_name} {order.last_name}
              </p>
              <p>Адрес: {order.delivery_address}</p>
            </section>

            <section className={styles.items}>
              {order.items.map((item) => (
                <article className={styles.item} key={item.id}>
                  {item.image ? (
                    <img
                      className={styles.itemImage}
                      src={imageUrl(item.image)}
                      alt={item.product_name}
                    />
                  ) : (
                    <div className={styles.itemImagePlaceholder} />
                  )}
                  <div>
                    <div className={styles.itemName}>{item.product_name}</div>
                    <div>Количество: {item.quantity}</div>
                  </div>
                  <div>{formatPrice(item.line_total)}</div>
                </article>
              ))}
            </section>

            <div className={styles.total}>Общая сумма: {formatPrice(order.total)}</div>
          </>
        ) : null}
      </main>
      <Subscribe />
      <Footer />
    </>
  );
}
