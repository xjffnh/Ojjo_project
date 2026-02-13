import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api/axios";
import styles from "./register.module.css"
import toast from "react-hot-toast";
import axios from "axios";

type RegisterForm = {
    email: string;
    password: string;
    password2: string;
    first_name: string;
    last_name: string;
    middle_name: string;
    phone: string;
};

export default function RegisterF() {
    const navigate = useNavigate();

    const [form, setForm] = useState<RegisterForm>({
        email: "",
        password: "",
        password2: "",
        first_name: "",
        last_name: "",
        middle_name: "",
        phone: "+7",
    });

    const change = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target

        setForm(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const [loading, setLoading] = useState(false);

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();

        const payload = {
        email: form.email,
        password: form.password,
        first_name: form.first_name,
        last_name: form.last_name,
        middle_name: form.middle_name,
        phone: form.phone,
    };

        if (!form.email || !form.password) {
            toast.error("Заполните обязательные поля");
            return;
        }

        if (form.password !== form.password2) {
            toast.error("Пароли не совпадают");
            return;
        }

        setLoading(true);

        try {
            await api.post("/auth/register/", payload);

            toast.success("Регистрация успешна");
            navigate("/login");
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                toast.error(
                    err.response?.data?.detail || "Ошибка регистрации"
                );
            } else {
                toast.error("Неизвестная ошибка");
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className={styles.Rform} onSubmit={submit}>
            <input name="email"
                placeholder="Email"
                value={form.email}
                onChange={change} />

            <input name="password"
                type="password"
                placeholder="Пароль"
                value={form.password}
                onChange={change} />

            <input name="password2"
                type="password"
                placeholder="Повторите пароль"
                value={form.password2}
                onChange={change} />

            <input name="first_name"
                placeholder="Имя"
                value={form.first_name}
                onChange={change} />

            <input name="last_name"
                placeholder="Фамилия"
                value={form.last_name}
                onChange={change} />

            <input name="middle_name"
                placeholder="Отчество"
                value={form.middle_name}
                onChange={change} />

            <input name="phone"
                type="tel"
                placeholder="+7 "
                value={form.phone}
                onChange={change} />

            <button type="submit" disabled={loading}>{loading ? "Регистрация..." : "Регистрация"}</button>
        </form>
    );
}
