// Hook Layer

import { useContext } from "react";
import { AuthContext } from "../auth.context";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    const { user, setUser, loading, setLoading } = context;

    // Login
    const handleLogin = async ({ email, password }) => {

        setLoading(true);

        try {
            const data = await login({ email, password });

            if (!data?.user) {
                throw new Error("Login response did not contain user data");
            }

            setUser(data.user);

            return true;

        } catch (err) {

            setUser(null);
            console.error("Login failed:", err);

            return false;

        } finally {
            setLoading(false);
        }
    };

    // Register
    const handleRegister = async ({ username, email, password }) => {

        setLoading(true);

        try {
            const data = await register({ username, email, password });

            if (!data?.user) {
                throw new Error("Registration response did not contain user data");
            }

            setUser(data.user);

            return true;

        } catch (err) {

            console.error("Registration failed:", err);

            return false;

        } finally {
            setLoading(false);
        }
    };

    // Logout
    const handleLogout = async () => {

        setLoading(true);

        try {
            await logout();

            setUser(null);

            return true;

        } catch (err) {

            console.error("Logout failed:", err);

            return false;

        } finally {
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        handleRegister,
        handleLogin,
        handleLogout
    };
};