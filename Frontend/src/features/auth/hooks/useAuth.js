// Hook Layer
// this is the hook layer, it's use is to manage State layer and Api layer.

import { useContext, useEffect } from "react";
import { AuthContext }  from "../auth.context";
import { login, register, logout, getMe } from "../services/auth.api";



export const useAuth= ()=> {

  const context = useContext(AuthContext)
  const {user, setUser, loading, setLoading} = context

//  these are made to show the loading screen while the information is being fetched, tho its ui will have the loading animation

  const handleLogin = async({email, password})=> {
    setLoading(true)  // manages loading state
    try {
      const data = await login({email, password}) // calling api
      setUser(data.user) // manages user state
    } catch (err) {

    }finally{
      setLoading(false)
    }
  }

  const handleRegister = async({username, email, password})=> {
    setLoading(true)
    try {
      const data = await register({username, email, password})
      setUser(data.user)
    } catch (err) {

    }finally{
      setLoading(false)
    }
  }

  const handleLogout = async()=> {
    setLoading(true)
    try {
      const data = await logout()
      setUser(null)
    } catch (err) {

    }finally{
      setLoading(false)
    }
  }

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

}, [setUser, setLoading]);

  return{ user, loading, handleRegister, handleLogin, handleLogout}
}