// State Layer

import { createContext, useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children})=> {

  const [user, setUser] = useState(null) // snippet : useStateSnippet
  const [loading, setLoading] = useState(false)

  return (
    <AuthContext.Provider
    value={{ user, setUser, loading, setLoading }}>
      {children}
    </AuthContext.Provider>
  )

}