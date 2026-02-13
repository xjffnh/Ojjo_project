import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { api } from "../api/axios";
import FullDescrip from "../component/layout/fullDescrip.tsx";
import Header from "../component/layout/Header.tsx";
import ProductDescription from "../component/layout/ProductDescription.tsx";
import Subscribe from "../component/layout/Subscribe.tsx";
import Footer from "../component/layout/footer.tsx";
import type { Product } from "../interfaces/catalog";

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!id) return;

    const loadProduct = async () => {
      try {
        const response = await api.get<Product>(`/products/products/${id}/`);
        setProduct(response.data);
      } catch (err) {
        console.error("ERROR:", err);
      }
    };

    void loadProduct();
  }, [id]);

  if (!product) return <div>Загрузка...</div>;

  return (
    <>
      <Header />
      <ProductDescription />
      <FullDescrip product={product} />
      <Subscribe />
      <Footer />
    </>
  );
}
