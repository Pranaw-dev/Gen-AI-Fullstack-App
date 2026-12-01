// State Layer

import { createContext, useEffect, useState } from "react";
import { getMe } from "./services/auth.api";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Check whether a user is already logged in
    useEffect(() => {

        let isMounted = true;

        const getAndSetUser = async () => {

            try {
                const data = await getMe();

                if (isMounted) {
                    setUser(data?.user ?? null);
                }

            } catch (err) {

                if (isMounted) {
                    setUser(null);

                    if (err.response?.status !== 401) {
                        console.error("Authentication check failed:", err);
                    }
                }

            } finally {

                if (isMounted) {
                    setLoading(false);
                }

            }
        };

        getAndSetUser();

        return () => {
            isMounted = false;
        };

    }, []);

    return (
        <AuthContext.Provider
            value={{ user, setUser, loading, setLoading }}
        >
            {children}
        </AuthContext.Provider>
    );
};