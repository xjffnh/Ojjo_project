import { useEffect, useState } from "react";
import type { Product } from "../interfaces/catalog";
import { api } from "../api/axios";
import type { ProductRaw } from "../interfaces/productRaw";
import type { Dictionaries } from "../interfaces/productForm";
import { mapProduct } from "../utils/productMapper";

function sortCatalogProducts(items: Product[]): Product[] {
  return [...items].sort((a, b) => {
    const aOutOfStock = a.stock <= 0;
    const bOutOfStock = b.stock <= 0;

    // Out-of-stock products are always at the end.
    if (aOutOfStock !== bOutOfStock) {
      return aOutOfStock ? 1 : -1;
    }

    // Among available products, discounted items are shown first.
    if (!aOutOfStock && !bOutOfStock) {
      const aDiscounted = a.discount > 0;
      const bDiscounted = b.discount > 0;
      if (aDiscounted !== bDiscounted) {
        return aDiscounted ? -1 : 1;
      }
    }

    return 0;
  });
}

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const [
          productsRes,
          categories,
          brands,
          collections,
          sex,
          seasons,
          events
        ] = await Promise.all([
          api.get<ProductRaw[]>('/products/products'),
          api.get('/products/categories/'),
          api.get('/products/brands/'),
          api.get('/products/collections/'),
          api.get('/products/sex/'),
          api.get('/products/seasons/'),
          api.get('/products/events/')
        ]);

        const dicts: Dictionaries = {
          categories: categories.data,
          brands: brands.data,
          collections: collections.data,
          sex: sex.data,
          seasons: seasons.data,
          events: events.data,
        };

        const mappedProducts = productsRes.data.map((p) => mapProduct(p, dicts));
        setProducts(sortCatalogProducts(mappedProducts));
      } catch (err) {
        setError("Ошибка загрузки");
        console.error(err);
      } finally {
        setLoading(false); 
      }
    }


    load();
  }, []);

  return {products, loading, error};
}
