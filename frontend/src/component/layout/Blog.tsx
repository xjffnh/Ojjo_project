import styles from './Blog.module.css'
import img1 from '../../assets/Blog/Rectangle 5.svg'
import img2 from '../../assets/Blog/Rectangle 5-1.svg'
import img3 from '../../assets/Blog/Rectangle 5-2.svg'

function Blog() {
    const items = [
        { title: 'Как выбрать часы для своей будущей жены', img: img1 },
        { title: 'Запонки для мужа: 7 ключевых правил покупки аксессуара', img: img2 },
        { title: 'Как выбрать обручальные кольца молодоженам', img: img3 }
    ]
    return (
        <div className={styles.blogContent}>
            <p>Полезные статьи</p>
            <h1>Лучшие советы по подбору дорогих подарков</h1>
            <div className={styles.blogItems}>
                {items.map((item, i) => (
                    <div key={i}
                        className={styles.card}
                        style={{ backgroundImage: `url(${item.img})` }}>
                        <span className={styles.title}>{item.title}</span>
                    </div>
                ))}
            </div>
            <button>читать наш блог</button>
        </div>
    )
}

export default Blog;
