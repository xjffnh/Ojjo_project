import styles from "./ProductDictionariesSelects.module.css"
import type { Dictionaries } from "../../interfaces/productForm"
import { addDictionaryItem, type DictionaryType } from "../../api/dictionaries"
import DictionaryAddModal from "../forms/DictionaryAddModal"
import Select from "../forms/select"
import { useState } from "react"

type Props = {
    dicts: Dictionaries
    values: {
        category: string
        brand: string
        collection: string
        season: string
        event: string
        sex: string
    }
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
    onDictionaryAdded: (
        type: DictionaryType,
        item: { id: number; name: string }
    ) => void
}

export default function ProductDictionariesSelects({
    dicts,
    values,
    onChange,
    onDictionaryAdded,
}: Props) {
    const [isOpen, setIsOpen] = useState(false)
    const [currentDict, setCurrentDict] = useState<DictionaryType | null>(null)

    const handleAddClick = (dict: DictionaryType) => {
        setCurrentDict(dict)
        setIsOpen(true)
    }

    const handleSubmit = async (name: string) => {
        if (!currentDict) return

        const newItem = await addDictionaryItem(currentDict, name)

        onDictionaryAdded(currentDict, newItem)

        setIsOpen(false)
        setCurrentDict(null)
    }

    const DICT_TITLES: Record<DictionaryType, string> = {
        categories: "категорию",
        brands: "бренд",
        collections: "коллекцию",
        seasons: "сезон",
        events: "событие",
        sex: "пол",
    }

    return (
        <>
            <div className={styles.grid}>
                <Select
                    label="Категория"
                    name="category"
                    value={values.category}
                    items={dicts.categories}
                    onChange={onChange}
                    onAddClick={() => handleAddClick("categories")}
                />

                <Select
                    label="Бренд"
                    name="brand"
                    value={values.brand}
                    items={dicts.brands}
                    onChange={onChange}
                    onAddClick={() => handleAddClick("brands")}
                />

                <Select
                    label="Коллекция"
                    name="collection"
                    value={values.collection}
                    items={dicts.collections}
                    onChange={onChange}
                    onAddClick={() => handleAddClick("collections")}
                />

                <Select
                    label="Сезон"
                    name="season"
                    value={values.season}
                    items={dicts.seasons}
                    onChange={onChange}
                    onAddClick={() => handleAddClick("seasons")}
                />

                <Select
                    label="Событие"
                    name="event"
                    value={values.event}
                    items={dicts.events}
                    onChange={onChange}
                    onAddClick={() => handleAddClick("events")}
                />

                <Select
                    label="Для кого"
                    name="sex"
                    value={values.sex}
                    items={dicts.sex}
                    onChange={onChange}
                    onAddClick={() => handleAddClick("sex")}
                />
            </div>

            <DictionaryAddModal
                open={isOpen}
                title={currentDict ? DICT_TITLES[currentDict] : ""}
                onClose={() => {
                    setIsOpen(false)
                    setCurrentDict(null)
                }}
                onSubmit={handleSubmit}
            />
        </>
    )
}
