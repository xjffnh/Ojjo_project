import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

import { api } from "../../api/axios";
import Heart from "../../assets/heart.svg";
import Pencil from "../../assets/pencil.svg";
import { useAuth } from "../../hooks/useAuth";
import type { Product } from "../../interfaces/catalog";
import styles from "./ProductCard.module.css";

type Props = {
  product: Product;
};

function toMoney(value: number | string): number {
  if (typeof value === "number") return value;
  const parsed = Number(value);
  return Number.isNaN(parsed) ? 0 : parsed;
}

export default function ProductCard({ product }: Props) {
  const navigate = useNavigate();
  const { canManageProducts } = useAuth();
  const [isAdding, setIsAdding] = useState(false);

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/edit-product/${product.id}`);
  };

  const handleAddToCart = async () => {
    if (isAdding || product.stock <= 0) return;

    try {
      setIsAdding(true);
      await api.post("/products/cart/add/", {
        product_id: product.id,
        quantity: 1,
      });
      toast.success("Добавлено в корзину");
    } catch {
      toast.error("Не удалось добавить в корзину");
    } finally {
      setIsAdding(false);
    }
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
          onClick={() => navigate(`/product/${product.id}`)}
        />

        {canManageProducts && (
          <button
            className={styles.editButton}
            onClick={handleEdit}
            title="Редактировать"
          >
            <img src={Pencil} alt="Редактировать" />
          </button>
        )}
      </div>

      <div className={styles.info}>
        <div className={styles.priceContainer}>
          {product.discount > 0 ? (
            <div className={styles.priceWrapper}>
              <span className={styles.discount}>-{product.discount}%</span>
              <span
                className={styles.priceWithDiscount}
                onClick={() => navigate(`/product/${product.id}`)}
              >
                {toMoney(product.price_with_discount)} T
              </span>
              <span className={styles.oldPrice}>{toMoney(product.price)} T</span>
            </div>
          ) : (
            <span
              className={styles.price}
              onClick={() => navigate(`/product/${product.id}`)}
            >
              {toMoney(product.price)} T
            </span>
          )}

          <button
            className={styles.addToCart}
            type="button"
            disabled={isAdding || product.stock <= 0}
            onClick={handleAddToCart}
            title={product.stock <= 0 ? "Нет в наличии" : "Добавить в корзину"}
            aria-label={product.stock <= 0 ? "Нет в наличии" : "Добавить в корзину"}
          >
            <img src={Heart} alt="" />
          </button>
          
        </div>

        <div className={styles.details}>
          <span className={styles.category}>{product.category.name}</span>
          <span className={styles.brand}>{product.brand.name}</span>
          <span className={styles.stock}>
            {product.stock > 0 ? `В наличии: ${product.stock}` : "Нет в наличии"}
          </span>
        </div>
      </div>
    </div>
  );
}
