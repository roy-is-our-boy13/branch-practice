import { useState } from 'react'
import React from 'react';
import './components/Navbar.css';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <nav className="navbar">
      <div className="navbar-logo">
        <a href="/">Character Wiki</a>
      </div>
      
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    </>
  )
}

export default App
