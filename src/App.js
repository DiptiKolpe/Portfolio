// import logo from './logo.svg';
import React from 'react';
import { Routes, Route } from "react-router-dom";
import './App.css';

import Home from "./MyComponent/Home";
import About from "./MyComponent/About";
import Projects from "./MyComponent/Project";
import Contact from "./MyComponent/Contact";
import Resume from "./MyComponent/Resume";
import HomeNav from "./MyComponent/HomeNav.js";




function App() {
  return (
    <>
     
     <HomeNav/>

     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
     </Routes>
   

    </>
 

  
  );
}

export default App;
