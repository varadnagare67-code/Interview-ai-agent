import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/auth'
import { useEffect } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'
import InterviewPage from './pages/InterviewPage'
import InterviewHistory from './pages/InterviewHistory'
import Pricing from './pages/Pricing'
import InterviewReport from './pages/InterviewReport'
import { getRedirectResult } from 'firebase/auth'
import { auth } from './utils/firebase'

export const ServerUrl = "http://localhost:8000"

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    const getUser = async () => {
      try {
        // Step 1 — Redirect ke baad result check karo
        const redirectResult = await getRedirectResult(auth)
        
        if (redirectResult) {
          // Google se naya login hua hai
          const name = redirectResult.user.displayName
          const email = redirectResult.user.email
          const res = await axios.post(
            ServerUrl + "/api/auth/google",
            { name, email },
            { withCredentials: true }
          )
          dispatch(setUserData(res.data))
          return
        }

        // Step 2 — Already logged in user check karo
        const result = await axios.get(
          ServerUrl + "/api/user/current-user",
          { withCredentials: true }
        )
        dispatch(setUserData(result.data))

      } catch (error) {
        console.log(error)
        dispatch(setUserData(null))
      }
    }
    getUser()
  }, [dispatch])

  return (
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/auth' element={<Auth/>}/>
      <Route path='/interview' element={<InterviewPage/>}/>
      <Route path='/history' element={<InterviewHistory/>}/>
      <Route path='/pricing' element={<Pricing/>}/>
      <Route path='/report/:id' element={<InterviewReport/>}/>
    </Routes>
  )
}

export default App
