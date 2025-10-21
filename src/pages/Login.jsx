import { useState } from 'react'
import styles from '../styles/Login.module.css'
import { Button } from '@mui/material'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'



function Login() {

  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const OnLogin = () => {
    if (email.length < 14 || password.length < 8) {
      alert('Please give email of min length 14 and pwd of min 8 characters')
      setEmail('')
      setPassword('')
    }
    else {
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          navigate("/Main")
          const user = userCredential.user;

        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          alert("User not found")
          setEmail('')
          setPassword('')
        });
    }
  }


  return (
    <>
      <div className={styles.container}>
        <form>
          <h2>Login</h2>
          <label>Email: </label>
          <input onChange={(e) => setEmail(e.target.value)} type="email" placeholder='enter your email'
            minLength='14' />
          <br /><br />
          <label>Password: </label>
          <input onChange={(e) => setPassword(e.target.value)} type="password" placeholder='enter your password'
            minLength='8' />
          <br /><br />
          <Button onClick={OnLogin} variant='contained'>Login</Button>
          <br /><br />
          <NavLink to='/SignUp' >Don't have an Account</NavLink>
        </form>
      </div>
    </>
  )
}

export default Login
