import toast from "react-hot-toast";
import styles from './ConfirmToast.module.css'

type Props = {
    message: string;
    onConfirm: () => void;
};

export function confirmToast({ message, onConfirm }: Props) {
    toast.custom((t) => (
        <div className={`${styles.confirm} ${t.visible ? styles.show : ''}`}>
            <div className={styles.text}>{message}</div>

            <div className={styles.actions}>
                <button
                    className={styles.cancel}
                    onClick={() => toast.dismiss(t.id)}
                >
                    Отмена
                </button>

                <button
                    className={styles.confirmBtn}
                    onClick={() => {
                        toast.dismiss(t.id)
                        onConfirm()
                    }}
                >
                    Удалить
                </button>
            </div>
        </div>
    ))
}