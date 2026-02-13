import styles from "./AddProduct.module.css";
import Trash from '../../assets/trash_backet.svg';
import { useState } from "react";

interface ProductImageUploadProps {
  image: File | null;
  previewUrl: string | null;
  error?: string;
  label?: string;
  onChange: (file: File | null) => void;
  isRequired?: boolean;
}

export default function ProductImageUpload({
  image,
  previewUrl,
  error,
  label = 'Изображение товара',
  onChange,
  isRequired = false,
}: ProductImageUploadProps) {
  const [localPreviewUrl, setLocalPreviewUrl] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file) {
      // Очищаем предыдущий URL превью
      if (localPreviewUrl) {
        URL.revokeObjectURL(localPreviewUrl);
      }

      const url = URL.createObjectURL(file);
      setLocalPreviewUrl(url);
      onChange(file);
    } else {
      onChange(null);
    }
  };

  const handleRemoveImage = () => {
    if (localPreviewUrl) {
      URL.revokeObjectURL(localPreviewUrl);
      setLocalPreviewUrl(null);
    }
    onChange(null);

    // Сбрасываем значение input файла
    const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const displayPreviewUrl = previewUrl || localPreviewUrl;

  return (
    <div className={styles.formRow}>
      <div className={styles.label}>
        {label}
        {isRequired && <span className={styles.requiredStar}> *</span>}
      </div>
      <div className={styles.fileUploadContainer}>
        <div className={styles.fileUpload}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            hidden
            id="imageUpload"
          />
          <label htmlFor="imageUpload" style={{ cursor: 'pointer' }}>
            <span className={styles.choose}>Выберите файл</span>
          </label>
          {image && <div className={styles.fileName}>{image.name}</div>}
          {error && <span className={styles.errorText}>{error}</span>}
        </div>

        {displayPreviewUrl && (
          <div className={styles.imagePreviewSide}>
            <img
              src={displayPreviewUrl}
              alt="Превью товара"
              className={styles.previewImageSmall}
            />
            <img
              src={Trash}
              alt="Удалить"
              className={styles.removeImageBtn}
              onClick={handleRemoveImage}
              style={{ cursor: 'pointer' }}
            />
          </div>
        )}
      </div>
    </div>
  );
}