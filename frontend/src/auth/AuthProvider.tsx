import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "./AuthContext";
import { api } from "../api/axios";

type Props = {
    children: React.ReactNode;
};

export function AuthProvider({ children }: Props) {
    const [user, setUser] = useState<User | null>(null);
    const [isAuth, setIsAuth] = useState(false);
    const [loading, setLoading] = useState(true)

    const isAdmin = user?.role === "admin"
    const isModerator = user?.role === "moderator"
    const canManageProducts = isAdmin || isModerator

    const login = async (
        email: string,
        password: string,
        rememberMe: boolean
    ) => {
        const res = await api.post("/users/login/", {
            email,
            password
        });

        const { access, refresh } = res.data;

        localStorage.setItem("access", access);

        if (rememberMe) {
            localStorage.setItem("refresh", refresh);
        } else {
            sessionStorage.setItem("refresh", refresh)
        }

        localStorage.setItem("access", access)

        api.defaults.headers.common.Authorization = `Bearer ${access}`;

        const profile = await api.get<User>("users/me/")

        setUser(profile.data);
        setIsAuth(true);
    };

    const logout = () => {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        sessionStorage.removeItem("refresh");

        delete api.defaults.headers.common.Authorization

        setUser(null);
        setIsAuth(false);
    };

    useEffect(() => {
        const access = localStorage.getItem("access");

        if (!access) {
            setLoading(false);
            return;
        }

        api.defaults.headers.common.Authorization = `Bearer ${access}`;

        const loadProfile = async () => {
            try {
                const res = await api.get<User>("/users/me/");
                setUser(res.data);
                setIsAuth(true);
            } catch {
                setUser(null);
                setIsAuth(false);
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, []);


    return (
        <AuthContext.Provider
            value={{
                user,
                isAuth,
                login,
                logout,
                isAdmin,
                isModerator,
                canManageProducts
            }}
        >
            {!loading && children}
        </AuthContext.Provider>
    );
}
