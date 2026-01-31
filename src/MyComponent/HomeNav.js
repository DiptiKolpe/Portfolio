import React,{useState} from 'react'
import "./HomeNav.css";
import { Link } from 'react-router-dom';





export default function HomeNav() {

  return (
    <>
    <nav className='navbar'>

      <h2 className='logo'>My Portfolio</h2>

      <ul className='nav-links'>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/project">Project</Link></li>
        <li><Link to="/resume">Resume</Link></li>
        
      </ul>
    </nav>

  
      <div style={{ padding: "40px" }}>
      
      </div>
    
    </>
    
  )
}
