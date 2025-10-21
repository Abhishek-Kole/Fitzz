import { useState } from 'react'
import style from '../styles/SignUp.module.css'
import { Button } from '@mui/material'
import { Navigate, NavLink, useNavigate } from 'react-router-dom'
import { createUserWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'


function SignUp() {

  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const OnSignup = () => {
    if (email.length < 14 || password.length < 8) {
      alert('Please give email of min length 14 and pwd of min 8 characters')
      setEmail('')
      setPassword('')
    }
    else {
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredentials) => {
          const user = alert("Acc has been created")
          navigate("/Login")
        })
        .catch((error) => {
          alert("Invalid Input or Account already exist")
          setEmail('')
          setPassword('')
        })

    }
  }




  return (
    <>
      <div className={style.container}>
        <form>
          <div>
            <h2>Signup</h2>
            <br />
            <label>Email: </label>
            <input value={email} onChange={(e) => { setEmail(e.target.value) }} type="email" placeholder='enter your email'
              minLength='14' />
            <br /><br />
            <label>Password: </label>
            <input value={password} onChange={(e) => { setPassword(e.target.value) }} type="password" placeholder='enter your password'
              minLength='8' />
            <br /><br />
          </div>
          <Button onClick={OnSignup} variant='contained'>Sign Up</Button>
          
          <br /><br />
          <NavLink to='/Login' >Already have an Account</NavLink>
        </form> 
      </div>
    </>
  )
}

export default SignUp
