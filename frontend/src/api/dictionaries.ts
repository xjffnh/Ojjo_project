import { api } from "./axios";

export type DictionaryType =
| "categories"
| "brands"
| "collections"
| "seasons"
| "events"
| "sex"

export async function addDictionaryItem (
    type: DictionaryType,
    name: string,
) {
    const { data } = await api.post(`/products/${type}/`, { name })
    return data
}