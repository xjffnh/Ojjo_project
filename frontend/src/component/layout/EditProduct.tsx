import type { Product } from "../../interfaces/catalog";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import styles from "./AddProduct.module.css";
import ProductDictionariesSelects from "./ProductDictionariesSelects";
import ProductImageUpload from "./ProductImageUpload";
import ProductPriceSection from "./ProductPriceSection";
import ProductHeader from "./ProductHeader";
import ProductTextarea from "./ProductTextarea";
import toast from "react-hot-toast";
import { api } from "../../auth/axiosAuth";
import axios from "axios";
import { useProductForm, useProductDictionaries } from "../../hooks/useProductForm";
import { confirmToast } from "../forms/ConfirmToast";

export default function EditProduct() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [productData, setProductData] = useState<Product | null>(null);

  // Используем хук формы
  const { form, setForm, errors, previewUrl, handleChange, handleImageChange, validateForm } = useProductForm(undefined, true);

  // Используем хук словарей
  const { dicts, loading: dictsLoading, handleDictionaryAdded } = useProductDictionaries();

  // Загружаем данные товара
  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await api.get(`/products/products/${id}/`);
        const data = response.data;

        setProductData(data);

        // Заполняем форму данными товара
        setForm({
          name: data.name || '',
          description: data.description || '',
          price: data.price?.toString() || '',
          discount: data.discount?.toString() || '',
          stock: data.stock?.toString() || '',
          category: data.category?.toString() || '',
          brand: data.brand?.toString() || '',
          collection: data.collection?.toString() || '',
          sex: data.sex?.toString() || '',
          season: data.season?.toString() || '',
          event: data.event?.toString() || '',
          image: null, // Изображение не загружаем в состояние File
        });

      } catch (error) {
        console.error("Ошибка загрузки товара:", error);
        toast.error("Не удалось загрузить данные товара");
        navigate("/catalog");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, setForm, navigate]);

  const handleSubmit = async () => {
    if (!validateForm()) {
      toast.error('Заполните обязательные поля');
      return;
    }

    setLoading(true);

    const data = new FormData();

    // Добавляем все поля формы
    Object.entries(form).forEach(([key, value]) => {
      if (key === 'image') {
        // Если загружено новое изображение, добавляем его
        if (value instanceof File) {
          data.append(key, value);
        }
      } else if (value !== null && value !== "" && value !== undefined) {
        data.append(key, value as string);
      }
    });

    try {
      await api.patch(`/products/products/${id}/`, data, {
        headers: {
          "Content-Type": "multipart/form-data"
        },
      });

      toast.success('Товар успешно обновлен!');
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

   const handleDelete = () => {
    confirmToast({
      message: "Удалить этот товар?",
      onConfirm: async () => {
        try {
          await api.delete(`/products/products/${id}/`);
          toast.success('Товар удален!');
          navigate('/catalog')
        } catch (error) {
          console.error('Ошибка удаления: ', error);
          toast.error('Не удалось удалить товар')
        }
      }
    })
  }

  if (dictsLoading || loading) return <div>Загрузка...</div>;
  if (!productData) return <div>Товар не найден</div>;

  return (
    <div className={styles.container}>
      <ProductHeader title="Редактировать товар" />

      <div className={styles.formSection}>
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
        <div className={styles.formRow}>
          <div className={styles.label}>Текущее изображение</div>
          {productData.image && (
            <div className={styles.currentImage}>
              <img
                src={productData.image}
                alt="Текущее изображение товара"
                className={styles.currentImagePreview}
              />
            </div>
          )}
          <ProductImageUpload
            image={form.image}
            previewUrl={previewUrl}
            error={errors.image}
            onChange={handleImageChange}
            label=""
          />
        </div>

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

        {/* Кнопки действий */}
        <div className={styles.actionButtons}>
          <button
            className={`${styles.add} ${styles.saveButton}`}
            disabled={loading}
            onClick={handleSubmit}
          >
            {loading ? "Сохранение..." : "Сохранить изменения"}
          </button>

          <button
            className={styles.deleteButton}
            onClick={handleDelete}
            type="button"
          >
            Удалить товар
          </button>

          <button
            className={styles.cancelButton}
            onClick={() => navigate('/catalog')}
            type="button"
          >
            Отмена
          </button>
        </div>
      </div>
    </div>
  );
}