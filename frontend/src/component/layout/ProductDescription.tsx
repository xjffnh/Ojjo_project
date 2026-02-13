import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import { useNavigate, useParams } from "react-router-dom";

import { api } from "../../api/axios";
import type { Product } from "../../interfaces/catalog";
import styles from "./ProductDescription.module.css";

export default function ProductDescription() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [dots, setDots] = useState("");
  const [showReadMore, setShowReadMore] = useState(false);
  const [cartLoading, setCartLoading] = useState(false);

  const descriptionRef = useRef<HTMLDivElement>(null);
  const DESCRIPTION_MAX_HEIGHT = 540;

  useEffect(() => {
    if (!id) return;

    const fetchProductData = async () => {
      try {
        const productRes = await api.get(`/products/products/${id}/`);
        const productData = productRes.data;

        const [categoryRes, brandRes] = await Promise.all([
          api.get(`/products/categories/${productData.category}/`),
          api.get(`/products/brands/${productData.brand}/`),
        ]);

        setProduct({
          ...productData,
          category: categoryRes.data,
          brand: brandRes.data,
        });
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };

    void fetchProductData();
  }, [id]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? `${prev}.` : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!descriptionRef.current) return;

    const checkHeight = () => {
      const el = descriptionRef.current;
      if (el) {
        setShowReadMore(el.scrollHeight > DESCRIPTION_MAX_HEIGHT);
      }
    };

    checkHeight();
    window.addEventListener("resize", checkHeight);

    return () => window.removeEventListener("resize", checkHeight);
  }, [product]);

  const handleReadMore = () => {
    document.getElementById("full-description")?.scrollIntoView({ behavior: "smooth" });
  };

  const addCurrentProductToCart = async (): Promise<boolean> => {
    if (!product || cartLoading) return false;
    if (product.stock <= 0) {
      toast.error("Товара нет в наличии");
      return false;
    }

    try {
      setCartLoading(true);
      await api.post("/products/cart/add/", {
        product_id: product.id,
        quantity: 1,
      });
      return true;
    } catch (error) {
      console.error(error);
      toast.error("Не удалось добавить товар в корзину");
      return false;
    } finally {
      setCartLoading(false);
    }
  };

  const addToCart = async () => {
    const ok = await addCurrentProductToCart();
    if (ok) {
      toast.success("Товар добавлен в корзину");
    }
  };

  const buyNow = async () => {
    const ok = await addCurrentProductToCart();
    if (ok) {
      navigate("/checkout");
    }
  };

  if (!product) {
    return <div className={styles.loading}>Загрузка{dots}</div>;
  }

  return (
    <>
      <div className={styles.navigation}>
        <p onClick={() => navigate("/")}>Главная |</p>
        <p onClick={() => navigate("/catalog")}>Каталог |</p>
        <p>{product.category.name} |</p>
        <p>{product.name}</p>
      </div>

      <div className={styles.productContainer}>
        <div className={styles.gallery}>
          <div className={styles.mainPhoto}>
            <img src={product.image} alt={product.name} />
          </div>
          <div className={styles.secondaryPhoto}>
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
            <img src={product.image} alt="" />
          </div>
        </div>

        <div className={styles.descriptionContainer}>
          <div
            className={styles.descriptionContent}
            ref={descriptionRef}
            style={{ maxHeight: DESCRIPTION_MAX_HEIGHT }}
          >
            <div>
              <h2 className={styles.name}>
                {product.category.name} {product.name}
              </h2>

              <div className={styles.subtitle}>
                <span>Категория: {product.category.name}</span>
                <span>Бренд: {product.brand.name}</span>
              </div>

              <p className={styles.description}>{product.description}</p>
            </div>
          </div>

          {showReadMore && (
            <div className={styles.gradientOverlay}>
              <div className={styles.gradient} />
              <button className={styles.readMoreBtn} onClick={handleReadMore}>
                Читать полностью
              </button>
            </div>
          )}

          <div className={styles.actionsArea}>
            <div className={styles.price}>{product.price} T</div>
            <div className={styles.buttons}>
              <button className={styles.buy} onClick={buyNow} disabled={cartLoading || product.stock <= 0}>
                {cartLoading ? "Обработка..." : "Купить"}
              </button>
              <button
                className={styles.basket}
                onClick={addToCart}
                disabled={cartLoading || product.stock <= 0}
              >
                {product.stock <= 0 ? "Нет в наличии" : cartLoading ? "Добавление..." : "Добавить в корзину"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
