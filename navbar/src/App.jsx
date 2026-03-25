import './navbar.css';

import React from 'react';

import {
  BrowserRouter,
  Route,
  Routes,
} from 'react-router-dom';

import About from './component/About';
import Carrier from './component/Carrier';
import Contact from './component/Contact';
import Home from './component/Home';
import Services from './component/Services';
import Navbar from './Navbar';

const App = () => {
  return (
    <div  >
    <BrowserRouter>
    <Navbar/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/carrier' element={<Carrier/>}/>
      <Route path='/services' element={<Services/>}/>

    </Routes>

    </BrowserRouter>

    </div>
  )
}

export default App