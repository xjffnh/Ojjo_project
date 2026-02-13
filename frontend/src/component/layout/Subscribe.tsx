import styles from './Subscribe.module.css'

function Subscribe() {
    return (
        <div className={styles.subContainer}>
            <p>Полезные советы и персональный предложения</p>
            <h1>Эксклюзивная рассылка</h1>
            <div className={styles.subContent}>
                <div className={styles.subList}>
                    <ul>
                        <li>
                            Индивидуальный дизайн
                        </li>
                        <li>
                            Доставка и оформление
                        </li>
                        <li>
                            Личный менеджер
                        </li>
                    </ul>
                </div>
                <form className={styles.subForm}>
                    <div className={styles.inputForm}>
                        <input type="email" placeholder="Ваш email" />
                        <button type="submit">Отправить</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Subscribe;
