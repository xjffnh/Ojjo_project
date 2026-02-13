import styles from './footer.module.css'
import Visa from '../../assets/Footer/visa.svg'
import MasterCard from '../../assets/Footer/mastercard.svg'
import Phone from '../../assets/Footer/phone.svg'
import Mail from '../../assets/Footer/mail.svg'
import Youtube from '../../assets/Footer/youtube.svg'
import Vk from '../../assets/Footer/vk.svg'
import Fb from '../../assets/Footer/fb.svg'
import Tg from '../../assets/Footer/tg.svg'
import E from '../../assets/Footer/e.svg'

function Footer() {
    return (
        <footer className={styles.footerContent}>
            <div className={styles.firstColumn}>
                <h1>Полезные ссылки</h1>
                <ul>
                    <li>
                        Доставка
                    </li>
                    <li>
                        Оплата
                    </li>
                    <li>
                        Акции
                    </li>
                    <li>
                        Политика конфиденциальности
                    </li>
                </ul>
            </div>
            <div className={styles.secondColumn}>
                <h1>оплата</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ullamcorper justo, nec, pellentesque.</p>
                <div className={styles.bankCards}>
                    <img src={Visa} alt="visa"/>
                    <img src={MasterCard} alt="MCard"/>
                </div>
            </div>
            <div className={styles.thirdColumn}>
                <h1>контакты</h1>
                <div className={styles.phoneNumber}>
                    <img src={Phone} alt="phone" />
                    <p>8 (812) 234-56-55</p>
                </div>
                <div className={styles.phoneNumber}>
                    <img src={Phone} alt="phone" />
                    <p>8 (812) 234-56-55</p>
                </div>
                <div className={styles.phoneNumber}>
                    <img src={Mail} alt="mail" />
                    <p>ojjo@ojjo.ru</p>
                </div>
            </div>
            <div className={styles.fourthColumn}>
                <h1>социальные сети</h1>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ullamcorper justo, nec, pellentesque.</p>
                <div className={styles.socialMedia}>
                    <img src={Youtube} alt="youtube"/>
                    <img src={Vk} alt="vk"/>
                    <img src={Fb} alt="fb"/>
                    <img src={Tg} alt="tg"/>
                    <img src={E} alt="e"/>
                </div>
            </div>
        </footer>
    )
}

export default Footer