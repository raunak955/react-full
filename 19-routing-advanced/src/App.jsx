import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import { Routes, Route } from 'react-router-dom'
import  Home  from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Notfound from './pages/Notfound'
import Men from './pages/Men'
import Women from './pages/Women'
import Kid from './pages/Kid'
import Courses from './pages/Courses'
import CoursesDetail from './pages/CoursesDetail'
import Navbar2 from './pages/Navbar2'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
      <Navbar/>
      <Navbar2/>
      <Routes>
        <Route path='/' element={<Home/>}/>
         <Route path='/about' element={<About/>}/>
           <Route path='/courses' element={<Courses/>}/>
           <Route path='/courses/:id' element={<CoursesDetail/>}/>
          <Route path='/product' element={<Product/>}>
          <Route path='/product/men' element={<Men/>}/>
           <Route path='/product/women' element={<Women/>}/>
           <Route path='/product/kid' element={<Kid/>}/>
           </Route>

          <Route path='*' element={<Notfound/>}/>
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
