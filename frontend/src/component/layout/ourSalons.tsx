import styles from './ourSalons.module.css'

function ourSalons() {
    return (
        <div className={styles.content}>
            <p className={styles.subtitle}>Не знаете, что выбрать?</p>
            <h1>Посетите наши салоны в Москве!</h1>
            <div className={styles.descript}>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut duis tortor vitae pellentesque egestas quam pulvinar.
                    Pellentesque porttitor velit sit pellentesque. Suspendisse donec pretium id dignissim. Dignissim ultrices eget orci viverra.
                    Egestas quis et ut ultrices imperdiet lectus nulla tempus. Pharetra lorem sem purus nisi libero viverra ipsum.</p>
            </div>
            <button>наши салоны</button>
        </div>
    )
}

export default ourSalons;
