import type { Product } from "../interfaces/catalog";
import type { Dictionaries, Option } from "../interfaces/productForm";
import type { ProductRaw } from "../interfaces/productRaw";

const findOption = (arr: Option[], id: number): Option =>
  arr.find(item => item.id === id) ?? { id, name: "—" };

export function mapProduct(raw: ProductRaw, dicts: Dictionaries): Product {

  const price = Number(raw.price);
  const discount = Number(raw.discount);

  const price_with_discount =
    discount > 0
      ? Math.round(price - (price * discount) / 100)
      : price;

  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    image: raw.image,
    stock: raw.stock,

    price,
    discount,
    price_with_discount,

    category: findOption(dicts.categories, raw.category),
    brand: findOption(dicts.brands, raw.brand),
    collection: findOption(dicts.collections, raw.collection),
    sex: findOption(dicts.sex, raw.sex),
    season: findOption(dicts.seasons, raw.season),
    event: findOption(dicts.events, raw.event),
  };
}