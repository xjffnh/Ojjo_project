import type React from "react";
import styles from "./AddProduct.module.css";

interface ProductPriceSectionProps {
  price: string;
  discount: string;
  stock: string;
  errors: {
    price?: string;
    stock?: string;
  };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function ProductPriceSection({ 
  price, 
  discount, 
  stock, 
  errors,
  onChange 
}: ProductPriceSectionProps) {
  return (
    <div className={`${styles.formRow} ${styles.rowContainer}`}>
      <div className={styles.row3}>
        <div>
          <div className={styles.label}>Цена *</div>
          <input
            name="price"
            placeholder="0"
            type="number"
            step="100"
            min="0"
            value={price}
            className={errors.price ? styles.error : ''}
            onChange={onChange}
          />
          {errors.price && <span className={styles.errorText}>{errors.price}</span>}
        </div>

        <div>
          <div className={styles.label}>Скидка %</div>
          <input
            type="number"
            name="discount"
            placeholder="0"
            min="0"
            max="100"
            value={discount}
            onChange={onChange}
          />
        </div>

        <div>
          <div className={styles.label}>Количество *</div>
          <input
            type="number"
            name="stock"
            placeholder="0"
            min="0"
            value={stock}
            className={errors.stock ? styles.error : ''}
            onChange={onChange}
          />
          {errors.stock && <span className={styles.errorText}>{errors.stock}</span>}
        </div>
      </div>
    </div>
  );
}