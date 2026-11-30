import { useState } from 'react'
import React from 'react';
import './components/Navbar.css';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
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
        <Home />
        <About />
        <Services />
        <Contact />
      </ul>
    </nav>
    </>
  )
}

export default App
