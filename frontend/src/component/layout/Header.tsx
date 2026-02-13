import { useNavigate } from "react-router-dom";

import like from "../../assets/Header/like.svg";
import logo from "../../assets/Header/logo.svg";
import profile from "../../assets/Header/profile.svg";
import search from "../../assets/Header/search.svg";
import { useAuth } from "../../hooks/useAuth";
import styles from "./Header.module.css";

function Header() {
  const navigate = useNavigate();
  const { isAuth } = useAuth();

  return (
    <header>
      <nav className={styles.topLine}>
        <ul>
          <li className={styles.navElement}>Контрагентам</li>
          <li className={styles.navElement}>Дизайнерам</li>
          <li className={styles.navElement}>Вакансии</li>
        </ul>

        <img
          className={styles.logo}
          src={logo}
          alt="logo"
          onClick={() => navigate("/")}
        />

        <ul>
          <li className={styles.search}>
            <span>Поиск</span>
            <img src={search} alt="search" />
          </li>

          <li className={styles.authSlot}>
            <div className={styles.profileWrapper}>
              {!isAuth ? (
                <span
                  className={styles.authLink}
                  onClick={() => navigate("/login")}
                >
                  Вход / Регистрация
                </span>
              ) : (
                <div
                  className={styles.profileLink}
                  onClick={() => navigate("/profile")}
                >
                  <span>Профиль</span>
                  <img src={profile} alt="profile" />
                </div>
              )}

              <div
                className={styles.likeLink}
                onClick={() => navigate("/cart")}
              >
                <span>Корзина</span>
                <img src={like} alt="cart" />
              </div>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
