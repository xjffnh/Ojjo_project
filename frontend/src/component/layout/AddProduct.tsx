import styles from "./AddProduct.module.css";
import ProductDictionariesSelects from "./ProductDictionariesSelects";
import ProductImageUpload from "./ProductImageUpload";
import ProductPriceSection from "./ProductPriceSection";
import ProductHeader from "./ProductHeader";
import ProductTextarea from "./ProductTextarea";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { api } from "../../auth/axiosAuth";
import axios from "axios";
import { useState } from "react";
import { 
  useProductForm, 
  useProductDictionaries 
} from "../../hooks/useProductForm";

export default function AddProduct() {
  const navigate = useNavigate();
  const { form, errors, previewUrl, handleChange, handleImageChange, validateForm } = useProductForm();
  const { dicts, loading: dictsLoading, handleDictionaryAdded } = useProductDictionaries();
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!validateForm()) {
      toast.error('Заполните обязательные поля');
      return;
    }

    setLoading(true);

    const data = new FormData();

    Object.entries(form).forEach(([key, value]) => {
      if (value !== null && value !== "" && value !== undefined) {
        if (key === 'image' && value instanceof File) {
          data.append(key, value);
        } else if (typeof value === 'string' && value.trim() !== '') {
          data.append(key, value);
        }
      }
    });

    try {
      await api.post('/products/products/', data, {
        headers: {
          "Content-Type": "multipart/form-data"
        },
      });

      toast.success('Товар успешно добавлен!');
      navigate('/catalog');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.log("SERVER ERROR:", error.response?.data);
        const errorMessage = error.response?.data?.message || 
                           error.response?.data?.detail || 
                           JSON.stringify(error.response?.data);
        toast.error(`Ошибка: ${errorMessage}`);
      } else {
        console.log("UNKNOWN ERROR:", error);
        toast.error("Неизвестная ошибка");
      }
    } finally {
      setLoading(false);
    }
  };

  if (dictsLoading) return <div>Загрузка...</div>;

  return (
    <div className={styles.container}>
      <ProductHeader title="Добавить товар" />

      <div className={styles.formSection}>
        {/* Название */}
        <div className={styles.formRow}>
          <div className={styles.label}>Название *</div>
          <input
            className={`${styles.full} ${errors.name ? styles.error : ''}`}
            name="name"
            placeholder="Введите название товара"
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <span className={styles.errorText}>{errors.name}</span>}
        </div>

        {/* Описание */}
        <ProductTextarea
          name="description"
          value={form.description}
          label="Описание"
          placeholder="Введите описание товара"
          onChange={handleChange}
        />

        {/* Цена, Скидка, Количество */}
        <ProductPriceSection
          price={form.price}
          discount={form.discount}
          stock={form.stock}
          errors={errors}
          onChange={handleChange}
        />

        {/* Загрузка изображения */}
        <ProductImageUpload
          image={form.image}
          previewUrl={previewUrl}
          error={errors.image}
          onChange={handleImageChange}
        />

        {/* Категории и фильтры */}
        <ProductDictionariesSelects
          dicts={dicts!}
          values={{
            category: form.category,
            brand: form.brand,
            collection: form.collection,
            season: form.season,
            event: form.event,
            sex: form.sex,
          }}
          onChange={handleChange}
          onDictionaryAdded={handleDictionaryAdded}
        />

        {/* Примечание */}
        <div className={styles.requiredNote}>
          <span>*</span> Обязательные поля для заполнения
        </div>

        {/* Кнопка отправки */}
        <button
          className={styles.add}
          disabled={loading}
          onClick={submit}
        >
          {loading ? "Идет добавление..." : "Добавить товар"}
        </button>
      </div>
    </div>
  );
}