import React from 'react'
import Navbar from './components/Nabar/Navbar'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import Home from './components/Home/Home'

const App = () => {
  return (
   <><Navbar/>
   <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
       
      </Routes>
    </BrowserRouter></>
  )
}

export default App