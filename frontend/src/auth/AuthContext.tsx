import { createContext } from "react";

export type User = {
    id: number;
    email: string;
    first_name: string;
    last_name: string;
    middle_name: string;
    avatar?: null | string;
    role: "user" | "moderator" | "admin"
};

export type AuthContextType = {
    user: User | null;
    isAuth: boolean;
    login: (email: string, password: string, rememberMe: boolean) => Promise<void>;
    logout: () => void;

    isAdmin: boolean;
    isModerator: boolean;
    canManageProducts: boolean;
};

export const AuthContext = createContext<AuthContextType | null>(null);
