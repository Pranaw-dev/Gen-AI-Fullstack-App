// Hook Layer
// this is the hook layer, it's use is to manage State layer and Api layer.

import { useContext } from "react";
import { AuthContext }  from "../auth.context";
import { login, register, logout } from "../services/auth.api";


export const useAuth= ()=> {

  const context = useContext(AuthContext)
  const {user, setUser, loading, setLoading} = context

//  these are made to show the loading screen while the information is being fetched, tho its ui will have the loading animation

const handleLogin = async({email, password})=> {
    setLoading(true)  // manages loading state
    const data = await login({email, password}) // calling api
    setUser(data.user) // manages user state
    setLoading(false)
  }

  const handleRegister = async({username, email, password})=> {
    setLoading(true)
    const data = await register({username, email, password})
    setUser(data.user)
    setLoading(false)
  }

  const handleLogout = async()=> {
    setLoading(true)
    const data = await logout()
    setUser(null)
    setLoading(false)
  }

  return{ user, loading, handleRegister, handleLogin, handleLogout}
}