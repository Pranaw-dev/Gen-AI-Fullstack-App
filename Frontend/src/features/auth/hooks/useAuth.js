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

    useEffect(()=> {
    const getAndSetUser = async() => {
      const data = await getMe() // works on tokens
      setUser(data.user)
      setLoading(false)
    }

    getAndSetUser() // function calling

  },[])

  return{ user, loading, handleRegister, handleLogin, handleLogout}
}