import { useEffect, useMemo, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";

import { api } from "../api/axios";
import Footer from "../component/layout/footer";
import Header from "../component/layout/Header";
import Subscribe from "../component/layout/Subscribe";
import { useAuth } from "../hooks/useAuth";
import type { Cart } from "../interfaces/cart";
import type { CheckoutPayload, Order } from "../interfaces/order";
import styles from "./CheckoutPage.module.css";

type CheckoutErrors = Partial<Record<keyof CheckoutPayload, string>>;

function toMoney(value: number | string): number {
  if (typeof value === "number") return value;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

function formatPrice(value: number | string): string {
  return `${toMoney(value).toLocaleString("ru-RU")} T`;
}

function validateForm(form: CheckoutPayload): CheckoutErrors {
  const errors: CheckoutErrors = {};

  if (!form.email.trim()) errors.email = "Введите Email";
  if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Неверный формат Email";
  }
  if (!form.phone.trim()) errors.phone = "Введите номер телефона";
  if (!form.first_name.trim()) errors.first_name = "Введите имя";
  if (!form.last_name.trim()) errors.last_name = "Введите фамилию";
  if (!form.delivery_address.trim()) {
    errors.delivery_address = "Введите адрес доставки";
  }

  return errors;
}

export default function CheckoutPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [errors, setErrors] = useState<CheckoutErrors>({});

  const [form, setForm] = useState<CheckoutPayload>({
    email: user?.email ?? "",
    phone: "",
    first_name: user?.first_name ?? "",
    last_name: user?.last_name ?? "",
    delivery_address: "",
    comment: "",
  });

  const isCartEmpty = useMemo(() => !cart || cart.items.length === 0, [cart]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        setLoading(true);
        const response = await api.get<Cart>("/products/cart/");
        setCart(response.data);
      } catch (error) {
        console.error(error);
        toast.error("Ошибка при загрузке корзины");
      } finally {
        setLoading(false);
      }
    };

    void loadCart();
  }, []);

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const submitOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (isCartEmpty || !cart) return;

    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Пожалуйста, запоните поля");
      return;
    }

    try {
      setSubmitting(true);
      const response = await api.post<Order>("/products/cart/checkout/", form);
      setCreatedOrder(response.data);
      setCart({ ...cart, items: [], total_items: 0, total_price: 0 });
      toast.success("Заказ создан");
    } catch (error: unknown) {
      const maybeError = error as { response?: { data?: { error?: string } } };
      const serverError = maybeError.response?.data?.error;
      toast.error(serverError || "Ошибка при создании заказа");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Header />
      <main className={styles.container}>
        <h1 className={styles.title}>Заказ</h1>

        {loading ? <div className={styles.empty}>Загрузка...</div> : null}

        {!loading && createdOrder ? (
          <section className={styles.confirm}>
            <h2>Заказ №{createdOrder.id} создан</h2>
            <p>Статус: {createdOrder.status}</p>
            <p>Всего: {formatPrice(createdOrder.total)}</p>
            <p>
              Детали заказа: <Link to={`/order/${createdOrder.id}`}>Страница заказа</Link>
            </p>
            <button
              className={styles.submit}
              type="button"
              onClick={() => navigate(`/order/${createdOrder.id}`)}
            >
              Посмотреть заказ
            </button>
          </section>
        ) : null}

        {!loading && !createdOrder && isCartEmpty ? (
          <section className={styles.empty}>
            Корзина пуста. Перейти в <Link to="/catalog">каталог</Link>.
          </section>
        ) : null}

        {!loading && !createdOrder && cart && cart.items.length > 0 ? (
          <div className={styles.layout}>
            <form className={styles.form} onSubmit={submitOrder}>
              <div className={styles.row}>
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" value={form.email} onChange={onChange} />
                {errors.email ? <small>{errors.email}</small> : null}
              </div>

              <div className={styles.row}>
                <label htmlFor="phone">Номер телефона</label>
                <input id="phone" name="phone" value={form.phone} onChange={onChange} />
                {errors.phone ? <small>{errors.phone}</small> : null}
              </div>

              <div className={styles.row}>
                <label htmlFor="first_name">Имя</label>
                <input id="first_name" name="first_name" value={form.first_name} onChange={onChange} />
                {errors.first_name ? <small>{errors.first_name}</small> : null}
              </div>

              <div className={styles.row}>
                <label htmlFor="last_name">Фамилия</label>
                <input id="last_name" name="last_name" value={form.last_name} onChange={onChange} />
                {errors.last_name ? <small>{errors.last_name}</small> : null}
              </div>

              <div className={styles.row}>
                <label htmlFor="delivery_address">Адрес доставки</label>
                <textarea
                  id="delivery_address"
                  name="delivery_address"
                  value={form.delivery_address}
                  onChange={onChange}
                />
                {errors.delivery_address ? <small>{errors.delivery_address}</small> : null}
              </div>

              <div className={styles.row}>
                <label htmlFor="comment">Коментарий</label>
                <textarea id="comment" name="comment" value={form.comment ?? ""} onChange={onChange} />
              </div>

              <button className={styles.submit} type="submit" disabled={submitting || isCartEmpty}>
                {submitting ? "Отправка..." : "Отправить заказ"}
              </button>
            </form>

            <aside className={styles.summary}>
              <ul className={styles.list}>
                {cart.items.map((item) => (
                  <li key={item.id}>
                    <span>{item.product_name} x{item.quantity}</span>
                    <strong>{formatPrice(item.line_total)}</strong>
                  </li>
                ))}
              </ul>

              <div>
                <strong>Всего: {formatPrice(cart.total_price)}</strong>
              </div>
            </aside>
          </div>
        ) : null}
      </main>
      <Subscribe />
      <Footer />
    </>
  );
}
