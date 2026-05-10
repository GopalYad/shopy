import React from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import {Route, Routes} from 'react-router-dom'
import UserLayout from './components/Layout/UserLayout'
const App = () => {
  return (
   <Routes>
    <Route path='/' element={<UserLayout/>}/>
   </Routes>
  )
}

export default App