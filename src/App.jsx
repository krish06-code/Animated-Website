 import React, { useRef } from 'react'
import { Route, Routes } from 'react-router-dom'
import Projects from './pages/Projects'
import Agence from './pages/Agence'
import Home from './pages/Home'
import Navbar from './components/navigation/Navbar'

 
 const App = () => {

 
   return (
     <div className='  text-white'>

      <Navbar/>
    
      <Routes>
        <Route path='/' element ={<Home/>} />
        <Route path='/projects' element ={<Projects/>} />
        <Route path='/agence' element ={<Agence/>} />
      </Routes>
     </div>
   )
 }
 
 export default App