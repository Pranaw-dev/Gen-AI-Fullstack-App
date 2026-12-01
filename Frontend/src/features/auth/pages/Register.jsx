import React, {useState} from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'    // calling hook


const Register = () =>{
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const {loading, handleRegister}= useAuth()   // calling useAuth

    const handleSubmit = async (e)=> {
      e.preventDefault()
      await handleRegister ({username, email, password})
      navigate("/")
    }

    if(loading){
      return (<main><h1>Loading...</h1></main>)
    }

    return(
      <main>
        <div className="form-container">

          <h1>Register</h1>

          <form onSubmit={handleSubmit}>

            <div className="input-group">
              <label htmlFor='username'>Username</label>
              <input
                onChange={(e)=>{ setUsername(e.target.value) }}  // 2 way binding
                type='text' id='username' name='username' placeholder='Enter username' required/>
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                onChange={(e)=>{ setEmail(e.target.value) }}  // 2 way binding
                type="email" id="email" name='email' placeholder='Enter email address' required/>
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                onChange={(e)=>{ setPassword(e.target.value) }}  // 2 way binding
                type="password" id="password" name='password' placeholder='Enter password' required/>
            </div>

            <button className='button primary-button'>Register</button>

          </form>

          <p>Already have an account? <Link to={"/Login"}>Login</Link></p>


        </div>
      </main>
    )
  }


export default Register