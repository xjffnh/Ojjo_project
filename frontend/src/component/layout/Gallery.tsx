import styles from './Gallery.module.css'
import img1 from '../../assets/Gallery/gallery__image.svg'
import img2 from '../../assets/Gallery/gallery__image-1.svg'
import img3 from '../../assets/Gallery/gallery__image-2.svg'
import img4 from '../../assets/Gallery/gallery__image-3.svg'
import img5 from '../../assets/Gallery/gallery__image-4.svg'
import img6 from '../../assets/Gallery/gallery__image-5.svg'

function Gallery() {
    const items = [
        { img: img1 },
        { img: img2 },
        { img: img3 },
        { img: img4 },
        { img: img5 },
        { img: img6 }
    ]
    return (
        <div className={styles.galleryContent}>
            <p>#ojjo_jewerly</p>
            <h1>Мы в социальных сетях</h1>
            <div className={styles.galleryItems}>
                {items.map((item, i) => (
                    <div key={i}
                        className={`${styles.card} ${styles[`card${i+1}`]}`}
                        style={{ backgroundImage: `url(${item.img})` }}>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Gallery;
