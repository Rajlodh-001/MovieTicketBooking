import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import AppRoutes from './routes/AppRoutes';
import LoginPage from './component/LoginPage';
import Navbar from './component/Navbar';

import RagistrationPage from './component/RagistrationPage';
import Movies from './component/MOvies';
// import NavBar from './layout/NavBar';
import { Route, Router, Routes } from 'react-router-dom';
import LandingPage from './component/LandingPage';
import Home from './component/Home';

function App() {
const [name ,setName]=useState("raj");
const [email,setEmail]= useState("dummyema12@gmail.com");


  return (
    <>
<Navbar/>
{/* <LoginPage/> */}
{/* <RagistrationPage/> */}
{/* <Movies/> */}
    <AppRoutes />

    {/* <Routes>
      <Route path="/" element={LandingPage}/>
      <Route path='/home' element ={Home}/>
    </Routes> */}
      
      
    </>
  )
}

export default App
