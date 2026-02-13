import { useNavigate } from "react-router-dom";
import styles from "./AddProduct.module.css";

interface ProductHeaderProps {
  title: string;
  backLink?: string;
}

export default function ProductHeader({ 
  title, 
  backLink = '/catalog' 
}: ProductHeaderProps) {
  const navigate = useNavigate();

  return (
    <div className={styles.title}>
      <span 
        onClick={() => { navigate(backLink); }} 
        style={{ cursor: 'pointer' }}
      >
        🠄
      </span>
      <h2>{title}</h2>
    </div>
  );
}