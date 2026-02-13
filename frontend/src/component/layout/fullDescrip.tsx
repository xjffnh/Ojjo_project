import styles from './fullDescrip.module.css'
import type { Product } from "../../interfaces/catalog";

import Delivery from '../../assets/fullDescrip/delivery.svg'
import Group from '../../assets/fullDescrip/Group.svg'
import Jewelry from '../../assets/fullDescrip/jewelry.svg'
import List from '../../assets/fullDescrip/list.svg'
import { useEffect, useRef, useState } from 'react';

type Props = {
    product: Product;
};

export default function FullDescrip({ product }: Props) {
    const descriptionRef = useRef<HTMLParagraphElement | null>(null);
    const [showReadMore, setShowReadMore] = useState(false);
    const [isExpanded, setIsExpanded] = useState(false)

    const handleReadMore = () => {
        // Только скроллим до компонента FullDescrip, не раскрываем текст
        const fullDescripElement = document.getElementById('full-description');
        if (fullDescripElement) {
            fullDescripElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }

        useEffect(() => {
            if (!descriptionRef.current) return;

            const checkHeight = () => {
                if (descriptionRef.current) {
                    const height = descriptionRef.current.scrollHeight;

                    setShowReadMore(height > 150);
                }
            }

            setTimeout(checkHeight, 0);

            window.addEventListener('resize', checkHeight);
            return () => window.removeEventListener('resize', checkHeight);
        }, [product.description, isExpanded]);

        const toggleDescription = () => {
            setIsExpanded(!isExpanded);
        }

        return (
            <div id='full-description' className={styles.container}>
                <div className={styles.descriptionContainer}>
                    <h2 className={styles.title}>Полное описание товара</h2>

                    <p
                        ref={descriptionRef}
                        className={`${styles.subtitle} ${isExpanded ? styles.expanded : ''}`}
                        style={{ maxHeight: isExpanded ? 'none' : '150px' }}
                    >
                        {product.description}
                    </p>
                    {showReadMore && (
                        <h4
                            className={styles.readMore}
                            onClick={() => {
                                toggleDescription()
                                handleReadMore()    
                            }}
                        >
                            {isExpanded ? 'Свернуть' : 'Читать полностью'}
                        </h4>
                    )}
                </div>
                <div className={styles.imgContainer}>
                    <div className={styles.feature}>
                        <img src={Delivery} alt="" />
                        <span>Бесплатная доставка</span>
                    </div>

                    <div className={styles.feature}>
                        <img src={List} alt="" />
                        <span>Индивидуальная доставка</span>
                    </div>

                    <div className={styles.feature}>
                        <img src={Group} alt="" />
                        <span>Бесплатная примерка</span>
                    </div>

                    <div className={styles.feature}>
                        <img src={Jewelry} alt="" />
                        <span>Личный подход</span>
                    </div>
                </div>
            </div>
        )
    }
