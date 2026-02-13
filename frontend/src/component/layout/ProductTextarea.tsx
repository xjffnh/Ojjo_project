import { useRef, useEffect } from "react";
import styles from "./AddProduct.module.css";

interface ProductTextareaProps {
  name: string;
  value: string;
  label: string;
  placeholder?: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export default function ProductTextarea({ 
  name, 
  value, 
  label, 
  placeholder = "",
  onChange 
}: ProductTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const autoResize = (el: HTMLTextAreaElement) => {
    el.style.height = "auto";
    el.style.height = el.scrollHeight + "px";
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e);
    autoResize(e.target);
  };

  useEffect(() => {
    if (textareaRef.current) {
      autoResize(textareaRef.current);
    }
  }, [value]);

  return (
    <div className={styles.formRow}>
      <div className={styles.label}>{label}</div>
      <textarea
        className={`${styles.full} ${styles.textarea}`}
        name={name}
        placeholder={placeholder}
        value={value}
        ref={textareaRef}
        onChange={handleChange}
      />
    </div>
  );
}