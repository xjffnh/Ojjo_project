import styles from "./select.module.css"

type SelectProps = {
    label: string
    name: string
    value: string
    items: { id: number; name: string }[]
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
    onAddClick?: () => void
}

export default function Select({
    label,
    name,
    value,
    items,
    onChange,
    onAddClick,
}: SelectProps) {
    return (
        <div className={styles.field}>
            <label className={styles.label}>{label}</label>
            <div className={styles.selectWrapper}>
                <select
                    name={name}
                    value={value}
                    onChange={onChange}
                    className={onAddClick ? styles.withAction : ""}
                >
                    <option value="">Выберите {label.toLowerCase()}</option>
                    {items.map(i => (
                        <option key={i.id} value={i.id}>
                            {i.name}
                        </option>
                    ))}

                </select>

                {onAddClick && (
                    <button
                        type="button"
                        className={styles.addBtn}
                        onClick={onAddClick}
                        title={`Добавить ${label}`}
                    >
                        +
                    </button>
                )}

            </div>
        </div>
    )
}