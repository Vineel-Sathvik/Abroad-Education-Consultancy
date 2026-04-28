import './App.css'

import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { GridLoader } from "react-spinners";
import Home from './Components/Home/Home'
import Destination from './Components/Destination/Destination';
import Discount from './Components/Discount/Disscount';
import NotFound from './Components/NotFound/NotFound'
import Header from './Components/Header/Header'
import About from './Components/About/About'
import Offers from './Components/Offers/Offers'


function App() {

  return (
    <BrowserRouter>
    <Header />
      <Routes>
        <Route path = "/" element={<Home />} />
        <Route path = "/course" element={<Destination />} />
        <Route path = "/discount" element = {<Discount /> } /> 
        <Route path = "/about" element = {<About /> } /> 
        <Route path = "/offers" element = {<Offers /> } /> 
        <Route path = "*" element = {<NotFound /> } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
