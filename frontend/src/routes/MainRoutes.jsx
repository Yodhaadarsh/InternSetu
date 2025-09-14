// import { Route } from 'lucide-react'
import React from 'react'
import { Routes , Route } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Login from '../pages/Login'
import Apply from '../pages/Apply'
import Home from '../pages/Home'
import Signup from '../pages/Signup'

const MainRoutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/login' element={<Login/>} />
        <Route path='/login' element={<Login/>} />
         <Route path='/signup' element={<Signup/>} />
    </Routes>
  )
}

export default MainRoutes