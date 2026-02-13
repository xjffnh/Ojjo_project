import { useEffect, useState } from "react";

import { api } from "../api/axios";
import type { Dictionaries } from "../interfaces/productForm";

export type ProductForm = {
  name: string;
  description: string;
  price: string;
  discount: string;
  stock: string;
  category: string;
  brand: string;
  collection: string;
  sex: string;
  season: string;
  event: string;
  image: File | null;
};

export type FormErrors = {
  [K in keyof ProductForm]?: string;
};

export function useProductForm(initialForm?: Partial<ProductForm>, isEditMode = false) {
  const [form, setForm] = useState<ProductForm>({
    name: "",
    description: "",
    price: "",
    discount: "",
    stock: "",
    category: "",
    brand: "",
    collection: "",
    sex: "",
    season: "",
    event: "",
    image: null,
    ...initialForm,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const resetForm = () => {
    setForm({
      name: "",
      description: "",
      price: "",
      discount: "",
      stock: "",
      category: "",
      brand: "",
      collection: "",
      sex: "",
      season: "",
      event: "",
      image: null,
    });
    setErrors({});
    setPreviewUrl(null);
  };

  const updateForm = (name: keyof ProductForm, value: string | File | null) => {
    setForm((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    updateForm(name as keyof ProductForm, value);
  };

  const handleImageChange = (file: File | null) => {
    if (file) {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }

    updateForm("image", file);
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Введите название товара";
    }

    if (!form.price.trim()) {
      newErrors.price = "Введите цену товара";
    } else if (Number.isNaN(parseFloat(form.price)) || parseFloat(form.price) <= 0) {
      newErrors.price = "Введите корректное значение";
    }

    if (!form.stock.trim()) {
      newErrors.stock = "Введите количество товара";
    } else if (Number.isNaN(parseInt(form.stock, 10)) || parseInt(form.stock, 10) < 0) {
      newErrors.stock = "Введите корректное значение";
    }

    if (!isEditMode && !form.image) {
      newErrors.image = "Загрузите изображение товара";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    form,
    setForm,
    errors,
    setErrors,
    previewUrl,
    setPreviewUrl,
    updateForm,
    handleChange,
    handleImageChange,
    validateForm,
    resetForm,
  };
}

export function useProductDictionaries() {
  const [dicts, setDicts] = useState<Dictionaries | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDictionaries = async () => {
      try {
        const [categories, brands, collections, sex, seasons, events] = await Promise.all([
          api.get("/products/categories/"),
          api.get("/products/brands/"),
          api.get("/products/collections/"),
          api.get("/products/sex/"),
          api.get("/products/seasons/"),
          api.get("/products/events/"),
        ]);

        setDicts({
          categories: categories.data,
          brands: brands.data,
          collections: collections.data,
          sex: sex.data,
          seasons: seasons.data,
          events: events.data,
        });
      } catch (error) {
        console.error("Error fetching dictionaries:", error);
      } finally {
        setLoading(false);
      }
    };

    void fetchDictionaries();
  }, []);

  const handleDictionaryAdded = (
    type: keyof Dictionaries,
    item: { id: number; name: string },
  ) => {
    setDicts((prev) => {
      if (!prev) return prev;

      const currentArray = prev[type] as Array<{ id: number; name: string }>;

      return {
        ...prev,
        [type]: [...currentArray, item],
      };
    });
  };

  return {
    dicts,
    loading,
    handleDictionaryAdded,
  };
}
