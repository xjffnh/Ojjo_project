import { useNavigate } from 'react-router-dom';
import styles from './firstScreen.module.css'
import brandItem from '../../assets/first/first-screen__brands-item.svg' 

function FirstScreen() {
    const navigate = useNavigate(); 

    return (
        <div className={styles.firstScreen}>
            <div className={styles.buttonContainer}>
                <h1>Долго, дорого, богато!</h1>
                <button onClick={() => navigate("/catalog")}>
                    Каталог изделий
                </button>
            </div>
            <div className={styles.brandContainer}>
                <img src={brandItem} alt="brandLogo" />
                <img src={brandItem} alt="brandLogo" />
                <img src={brandItem} alt="brandLogo" />
                <img src={brandItem} alt="brandLogo" />
                <img src={brandItem} alt="brandLogo" />
                <img src={brandItem} alt="brandLogo" />
            </div>
        </div>
    )
}

export default FirstScreen;
