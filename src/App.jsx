 import React from 'react'
 import NavBar from './components/NavBar'
 import { Route,Routes } from 'react-router-dom'
 import Home from "./pages/Home"
import PageNotFound from './pages/PageNotFound'
import Features from './pages/Features'
import About from './pages/About'
import Contact from './pages/Contact'
import Services from './pages/Services'
import BasicVersionAi from "./pages/BasicVersionAi"
import AdvancedAi from "./pages/AdvancedAi"
import PermiumAi from "./pages/PermiumAi"

 
 const App = () => {
   return (
     <div>
       <NavBar/>
       <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/features' element={<Features/>}>
        <Route index element={<BasicVersionAi/>}/>
        <Route path='basicversionai' element={<BasicVersionAi/>}/>
        <Route path='advancedai' element={<AdvancedAi/>}/>
        <Route path='permiumai' element={<PermiumAi/>}/>
        </Route>
        <Route path='/services' element={<Services/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
        {/* Error page */}
        <Route path='*' element={<PageNotFound/>}/>
       </Routes>

     </div>
   )
 }
 
 export default App
 