import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAuth } from "../../hooks/useAuth";
import { useProducts } from "../../hooks/useProduct";
import ProductCard from "./ProductCard";
import FilterSelect, { type FilterOption } from "./FilterSelect";
import styles from "./Catalog.module.css";

const ITEMS_PER_PAGE = 6;

type PriceFilter = "all" | "lt50000" | "50000_100000" | "100000_200000" | "gt200000";

const PRICE_OPTIONS: FilterOption[] = [
  { value: "all", label: "Цена" },
  { value: "lt50000", label: "До 50 000 T" },
  { value: "50000_100000", label: "50 000 - 100 000 T" },
  { value: "100000_200000", label: "100 000 - 200 000 T" },
  { value: "gt200000", label: "От 200 000 T" },
];

const PRICE_FILTER_VALUES = new Set<PriceFilter>([
  "all",
  "lt50000",
  "50000_100000",
  "100000_200000",
  "gt200000",
]);

function matchPriceFilter(price: number, filter: PriceFilter): boolean {
  if (filter === "all") return true;
  if (filter === "lt50000") return price < 50000;
  if (filter === "50000_100000") return price >= 50000 && price <= 100000;
  if (filter === "100000_200000") return price > 100000 && price <= 200000;
  return price > 200000;
}

function uniqueOptions(values: string[], fallbackLabel: string): FilterOption[] {
  const unique = [...new Set(values)].filter(Boolean);
  return [{ value: "all", label: fallbackLabel }, ...unique.map((v) => ({ value: v, label: v }))];
}

function normalizePriceFilter(value: string | null): PriceFilter {
  if (value && PRICE_FILTER_VALUES.has(value as PriceFilter)) {
    return value as PriceFilter;
  }
  return "all";
}

export default function Catalog() {
  const navigate = useNavigate();
  const { canManageProducts } = useAuth();
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  const [dots, setDots] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const { products, loading, error } = useProducts();

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? `${prev}.` : ""));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  const brandFilter = searchParams.get("brand") ?? "all";
  const priceFilter = normalizePriceFilter(searchParams.get("price"));
  const sexFilter = searchParams.get("sex") ?? "all";
  const collectionFilter = searchParams.get("collection") ?? "all";
  const seasonFilter = searchParams.get("season") ?? "all";
  const eventFilter = searchParams.get("event") ?? "all";

  const hasActiveFilters =
    brandFilter !== "all" ||
    priceFilter !== "all" ||
    sexFilter !== "all" ||
    collectionFilter !== "all" ||
    seasonFilter !== "all" ||
    eventFilter !== "all";

  const updateFilter = (key: string, value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === "all") nextParams.delete(key);
    else nextParams.set(key, value);
    setSearchParams(nextParams, { replace: true });
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const resetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
    setVisibleCount(ITEMS_PER_PAGE);
  };

  const brandOptions = useMemo(
    () => uniqueOptions(products.map((p) => p.brand.name), "Бренд"),
    [products],
  );
  const sexOptions = useMemo(
    () => uniqueOptions(products.map((p) => p.sex.name), "Для кого"),
    [products],
  );
  const collectionOptions = useMemo(
    () => uniqueOptions(products.map((p) => p.collection.name), "Коллекция"),
    [products],
  );
  const seasonOptions = useMemo(
    () => uniqueOptions(products.map((p) => p.season.name), "Сезон"),
    [products],
  );
  const eventOptions = useMemo(
    () => uniqueOptions(products.map((p) => p.event.name), "Событие"),
    [products],
  );

  const filteredProducts = products.filter((product) => {
    if (brandFilter !== "all" && product.brand.name !== brandFilter) return false;
    if (sexFilter !== "all" && product.sex.name !== sexFilter) return false;
    if (collectionFilter !== "all" && product.collection.name !== collectionFilter) return false;
    if (seasonFilter !== "all" && product.season.name !== seasonFilter) return false;
    if (eventFilter !== "all" && product.event.name !== eventFilter) return false;
    if (!matchPriceFilter(product.price, priceFilter)) return false;
    return true;
  });

  if (loading) return <p className={styles.loading}>Загрузка товаров {dots}</p>;
  if (error) return <p className={styles.error}>{error}</p>;

  const visibleProducts = filteredProducts.slice(0, visibleCount);
  const isAllVisible = visibleCount >= filteredProducts.length;

  const handleButtonClick = () => {
    if (isAllVisible) {
      setVisibleCount(ITEMS_PER_PAGE);
    } else {
      setVisibleCount((prev) => prev + ITEMS_PER_PAGE);
    }
  };

  return (
    <>
      {canManageProducts && (
        <div className={styles.addNew}>
          <button onClick={() => navigate("/add-product/")}>Добавить новый товар</button>
        </div>
      )}

      <div className={styles.filtersTop}>
        <div className={styles.filters}>
          <FilterSelect
            label="Бренд"
            value={brandFilter}
            options={brandOptions}
            onChange={(value) => updateFilter("brand", value)}
          />
          <FilterSelect
            label="Цена"
            value={priceFilter}
            options={PRICE_OPTIONS}
            onChange={(value) => updateFilter("price", value)}
          />
          <FilterSelect
            label="Для кого"
            value={sexFilter}
            options={sexOptions}
            onChange={(value) => updateFilter("sex", value)}
          />
          <FilterSelect
            label="Коллекция"
            value={collectionFilter}
            options={collectionOptions}
            onChange={(value) => updateFilter("collection", value)}
          />
          <FilterSelect
            label="Сезон"
            value={seasonFilter}
            options={seasonOptions}
            onChange={(value) => updateFilter("season", value)}
          />
          <FilterSelect
            label="Событие"
            value={eventFilter}
            options={eventOptions}
            onChange={(value) => updateFilter("event", value)}
          />
        </div>

        {hasActiveFilters ? (
          <button className={styles.resetFilters} type="button" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        ) : null}
      </div>

      {filteredProducts.length === 0 ? (
        <div className={styles.emptyState}>Ничего не найдено по выбранным фильтрам</div>
      ) : (
        <>
          <div className={styles.catalog}>
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length > ITEMS_PER_PAGE && (
            <div className={styles.loadMoreWrapper}>
              <button className={styles.loadMoreButton} onClick={handleButtonClick}>
                {isAllVisible ? "Скрыть всё" : "Показать еще"}
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}
