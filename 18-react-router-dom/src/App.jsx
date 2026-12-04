import About from './pages/About';
import React from 'react'
import  Home  from './pages/Home';
import {Route, Routes  } from 'react-router-dom';
import Contact  from './pages/Contact';
import Navbar from './components/Navbar';
import Product from './components/Product';


const App = () => {
  return (
    <div>
     <Navbar/>

     <Routes>
      <Route path='/' element={<Home />}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/product' element={<Product/>}/>
     </Routes>
    </div>
  )
}

export default App