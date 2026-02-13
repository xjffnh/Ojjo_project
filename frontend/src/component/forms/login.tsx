import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import styles from "./login.module.css"
import axios from "axios";
import toast from "react-hot-toast";
import Eye from "../../assets/eye.svg"
import ClosedEye from "../../assets/eye-crossed.svg"

type FieldErrors = {
    email?: string;
    password?: string;
};

type LoginErrorResponse = {
    email?: string[];
    password?: string[];
    detail?: string;
}

export default function LoginForm() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false)
    const [rememberMe, setRememberMe] = useState(false)
    const [loading, setloading] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const getInputClass = (value: string, error?: string) => {
        if (error) return styles.inputError;
        if (!value) return styles.inputEmpty;
        return '';
    }

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return

        const errors: FieldErrors = {}

        if (!email.trim()) {
            errors.email = '3аполните поле'
        }

        if (!password) {
            errors.password = '3аполните поле'
        }

        if (Object.keys(errors).length > 0) {
            setFieldErrors(errors);
            return;
        }

        setFieldErrors({});
        setloading(true);

        try {
            await login(email.trim(), password, rememberMe);
            navigate("/profile");
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setFieldErrors({
                    email: 'Неверный E-mail или пароль',
                    password: 'Неверный E-mail или пароль'
                })
                const data = err.response?.data as LoginErrorResponse | undefined

                if (data?.detail) {
                    toast.error('Неверный E-mail или пароль');
                }
            } else {
                toast.error('Сетевая ошибка. Проверьте интернет соединение')
            }
        } finally {
            setloading(false)
        }
    };

    return (
        <form className={styles.form} onSubmit={submit}>
            <div className={styles.inputContainer}>
                <input
                    className={getInputClass(email, fieldErrors.email)}
                    placeholder="E-mail"
                    value={email}
                    onChange={e => {
                        setEmail(e.target.value);
                        setFieldErrors(prev => ({ ...prev, email: undefined }))
                    }}
                />
                <div className={styles.passwordWrapper}>
                    <input
                        className={getInputClass(password, fieldErrors.password)}
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Пароль"
                        value={password}
                        onChange={e => {
                            setPassword(e.target.value)
                            setFieldErrors(prev => ({ ...prev, password: undefined }))
                        }}
                    />
                    <span
                        className={styles.tooglePassword}
                        onClick={() => setShowPassword(prev => !prev)}
                    >
                        {showPassword ? <img src={Eye} /> : <img src={ClosedEye} />}
                    </span>
                </div>
                {fieldErrors.password && (
                    <p className={styles.errorText}>{fieldErrors.password}</p>
                )}
            </div>

            <label className={styles.remember}>
                <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={e => setRememberMe(e.target.checked)}
                />
                Запомнить меня
            </label>

            <button className={styles.log} disabled={loading}>
                {loading ? "Вход..." : "Войти"}
            </button>

            <div className={styles.createAkk}>
                <p className={styles.NoAkk}>Нет аккаунта? </p>
                <p className={styles.create} onClick={() => navigate('/register')} >Зарегистрироваться </p>
            </div>
        </form>
    )
}