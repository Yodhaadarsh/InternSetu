import React from 'react'
import MainRoutes from './routes/MainRoutes'
import Navbar from './components/Navbar'
import Details from './pages/Details'

const App = () => {
  return (
    <div>
      <Navbar/>
      <MainRoutes/>
    </div>
  )
}

export default App