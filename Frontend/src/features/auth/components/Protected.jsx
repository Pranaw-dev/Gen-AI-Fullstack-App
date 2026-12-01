// creating protected component

import { useAuth } from "../hooks/useAuth";
import { Navigate } from "react-router";

// eslint-disable-next-line no-unused-vars
import React from 'react'

const Protected = ({children}) => {
  const {loading, user} = useAuth()


  if(loading){
    return(
      <main>
        <h1>Loading...</h1>
      </main>
    )
  }

  if(!user){
    return <Navigate to={"/login"} />
  }

  return children
}

export default Protected