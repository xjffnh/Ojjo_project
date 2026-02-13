import { useState } from "react"
import styles from "./DictionaryAddModal.module.css"
import toast from "react-hot-toast"

type Props = {
    open: boolean
    title: string
    onClose: () => void
    onSubmit: (name: string) => void
}

export default function DictionaryAddModal({
    open,
    title,
    onClose,
    onSubmit,
}: Props) {
    const [value, setValue] = useState("")
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)

    if (!open) return null

    const handleSubmit = async () => {
        if (!value.trim()) {
            setError(true)
            toast.error('Введите название')
            return
        }

        try {
            setLoading(true)
            await onSubmit(value)
            toast.success(`${title} успешно добавлен`)
            setValue("")
            setError(false)
            onClose()
        } catch {
            toast.error(`Ошибка при добавлении`)
            setError(true)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.modal}>
            <h3>Добавить {title}</h3>

            <input
                className={error ? styles.inputError : ""}
                value={value}
                onChange={e => setValue(e.target.value)}
                placeholder="Название"
                disabled={loading}
            />

            <div className={styles.actions}>
                <button className={styles.bnt} onClick={onClose} disabled={loading}>Отмена</button>
                <button className={styles.bnt} onClick={handleSubmit} disabled={loading}>
                    {loading ? "Добавление" : "Добавить"}
                </button>
            </div>
        </div>
    )
}