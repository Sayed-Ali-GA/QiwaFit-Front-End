import { useState, useEffect } from 'react'
import { Route, Routes, useNavigate } from 'react-router-dom'

import * as authService from './services/authService.js'

import SignUp from './components/SignUp/SignUp'
import SignIn from './components/SignIn/SignIn'

import Home from './components/HomePage/HomePage.jsx'


import NavBar from './components/NavBar/NavBar.jsx'



const App = () => {
  const navigate = useNavigate()

  const initialState = authService.getUser()
  const [user, setUser] = useState(initialState);


  // Handle Sign Up
   const handleSignUp = async (formData) => {
    try {
      const res = await authService.signUp(formData)
      setUser(res)
      return { success: true }
      } catch (err) {
      return { success: false, message: err.message }
      }
    }

  // Handle Sign In
    const handleSignIn = async (formData) => {
    const res = await authService.signIn(formData)
    setUser(res)
    }

  // Handle Sign Out
  const handleSignOut = () => {
    localStorage.removeItem('token')
    setUser(null)
  }


  return (
    <>

      <NavBar user={user} handleSignOut={handleSignOut} />

      <Routes>

        <Route 
          path="/sign-up" 
          element={<SignUp handleSignUp={handleSignUp} 
          user={user} />} 
        />  

        <Route 
          path="/sign-in" 
          element={<SignIn handleSignIn={handleSignIn} 
          user={user} />} 
        />  

        <Route 
          path="/" 
          element={<Home user={user} 
          handleSignOut={handleSignOut} />}
        /> 



        <Route path="*" element={<h1>404 Not Found Go Home{user && <button onClick={() => navigate('/')}>Go Home</button>}</h1>} />      

      </Routes>
    </>
  )
}

export default App
