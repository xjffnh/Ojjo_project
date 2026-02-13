import styles from './secondScreen.module.css'
import rings from '../../assets/second/1rings.svg'
import sergi from '../../assets/second/2sergi.svg'
import podvesk from '../../assets/second/3podvesk.svg'
import zap from '../../assets/second/4zap.svg'
import bracers from '../../assets/second/5bracers.svg'
import watch from '../../assets/second/6watch.svg'

function secondScreen() {
    const items = [
        { title: 'КОЛЬЦА', img: rings },
        { title: 'СЕРЬГИ', img: sergi },
        { title: 'ПОДВЕСКИ', img: podvesk },
        { title: 'ЗАПОНКИ', img: zap },
        { title: 'БРАСЛЕТЫ', img: bracers },
        { title: 'ЧАСЫ', img: watch }
    ]
    return (
        <div className={styles.secondScreen}>
            <div className={styles.lozung}>
                <p>К мероприятиям</p>
                <h2>Настоящая красота здесь!</h2>
            </div>
            <div className={styles.content}>
                <div className={styles.buttonsContainer}>
                    <button>Свадьба</button>
                    <button>МУЖУ</button>
                    <button>жене</button>
                    <button>партнеру</button>
                    <button>коллекции</button>
                    <button>редкость</button>
                </div>
                <div className={styles.gridContainer}>
                    {items.map((item, i) => (
                        <div key={i}
                            className={styles.card}
                            style={{ backgroundImage: `url(${item.img})` }}>
                            <span className={styles.title}>{item.title}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default secondScreen;
