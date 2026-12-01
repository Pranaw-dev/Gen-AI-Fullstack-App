// eslint-disable-next-line no-unused-vars
import React, {useState} from 'react'
import "../auth.form.scss"
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'


const Login = () => {

  const{ loading, handleLogin } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")


  // const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const success = await handleLogin({ email, password })

    if (success) {
        navigate("/", { replace: true })
    }
}

  if(loading){
    return(
      <main>
        <h1>Loading.....</h1>
      </main>
      )
  }



  return(
    <main>
      <div className="form-container">

        <h1>Login</h1>

        <form onSubmit={handleSubmit}>


          <div className="input-group">
            <label htmlFor="email">Email</label>
            <input
              onChange={(e) => {setEmail(e.target.value)}}   // created 2 way binding
              type="email" id="email" name='email' placeholder='Enter email address' required/>
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              onChange={(e) => {setPassword(e.target.value)}}   // created 2 way binding
              type="password" id="password" name='password' placeholder='Enter password' required/>
          </div>

          <button className='button primary-button'>Login</button>

        </form>

        <p>Don't have an account? <Link to={"/Register"}>Register</Link></p>

      </div>
    </main>
  )
}

export default Login