import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { api } from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import type { MoneyValue } from "../../interfaces/cart";
import styles from "./profile.module.css";

type OrderSummary = {
  id: number;
  status: "pending" | "paid" | "shipped" | "completed" | "canceled";
  total: MoneyValue;
  created_at: string;
  items_count: number;
};

function toMoney(value: MoneyValue): number {
  if (typeof value === "number") return value;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatPrice(value: MoneyValue): string {
  return `${toMoney(value).toLocaleString("ru-RU")} T`;
}

function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("ru-RU");
}

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<OrderSummary[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    const loadOrders = async () => {
      if (!user) return;

      try {
        setLoadingOrders(true);
        const response = await api.get<OrderSummary[]>("/products/orders/my/");
        setOrders(response.data);
      } catch {
        setOrders([]);
      } finally {
        setLoadingOrders(false);
      }
    };

    void loadOrders();
  }, [user]);

  if (!user) return null;

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.avatarWrapper}>
          {user.avatar ? (
            <img
              src={user.avatar}
              alt="avatar"
              className={styles.avatar}
            />
          ) : (
            <div className={styles.avatarFallback}>
              {user.first_name?.[0]}
              {user.last_name?.[0]}
            </div>
          )}
        </div>
        <h2 className={styles.name}>{user.last_name} {user.first_name} {user.middle_name}</h2>
        <p className={styles.email}>{user.email}</p>

        <div className={styles.ordersBlock}>
          <h3 className={styles.ordersTitle}>Мои заказы</h3>

          {loadingOrders ? <p className={styles.ordersHint}>Загрузка заказов...</p> : null}

          {!loadingOrders && orders.length === 0 ? (
            <p className={styles.ordersHint}>У вас пока нет заказов</p>
          ) : null}

          {!loadingOrders && orders.length > 0 ? (
            <ul className={styles.ordersList}>
              {orders.map((order) => (
                <li key={order.id} className={styles.orderItem}>
                  <div>
                    <strong>Заказ #{order.id}</strong>
                    <p>{formatDate(order.created_at)} • {order.items_count} шт.</p>
                  </div>
                  <div className={styles.orderRight}>
                    <span>{formatPrice(order.total)}</span>
                    <button
                      type="button"
                      className={styles.orderOpen}
                      onClick={() => navigate(`/order/${order.id}`)}
                    >
                      Открыть
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <button className={styles.logout} onClick={logout}>
          Выйти
        </button>
      </div>
    </div>
  );
}
