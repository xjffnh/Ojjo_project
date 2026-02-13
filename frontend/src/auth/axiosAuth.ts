import axios from "axios";

import { API_BASE_URL } from "../config/api";

export const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true,
});

let isRefreshing = false;
let refreshPromise: Promise<string> | null = null;

async function refreshToken(): Promise<string> {
    const refresh =
        localStorage.getItem("refresh") ||
        sessionStorage.getItem("refresh");

    if (!refresh) throw new Error("No refresh token");

    const res = await axios.post(`${API_BASE_URL}/users/refresh/`, {
        refresh,
    }, {
        withCredentials: true,
    });

    const newAccess = res.data.access;
    localStorage.setItem("access", newAccess);
    return newAccess;
}

api.interceptors.response.use(
    (res) => res,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status !== 401 || originalRequest._retry) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            if (!isRefreshing) {
                isRefreshing = true;
                refreshPromise = refreshToken();
            }

            const newAccess = await refreshPromise!;
            isRefreshing = false;

            api.defaults.headers.common.Authorization = `Bearer ${newAccess}`;
            originalRequest.headers.Authorization = `Bearer ${newAccess}`;

            return api(originalRequest);
        } catch (e) {
            isRefreshing = false;
            localStorage.removeItem("access");
            localStorage.removeItem("refresh");
            sessionStorage.removeItem("refresh");

            window.location.href = "/login";
            return Promise.reject(e);
        }
    }
);
