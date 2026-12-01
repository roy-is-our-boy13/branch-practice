import { useState } from 'react'
import React from 'react';
import './components/Navbar.css';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Bio from './components/Bio.jsx';
import BioLink from './components/BioLink.jsx';
import Contact from './components/Contact.jsx';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [showBio, setShowBio] = useState(true)

  return (
    <>
     <nav className="navbar">
      <div className="navbar-logo">
        <a href="/">Character Wiki</a>
      </div>
      
      <ul className="navbar-links">
        <Home onClick={() => setShowBio(false)} />
        <About />
        <BioLink onClick={() => setShowBio(true)} />
        <Contact />
      </ul>
    </nav>
    {showBio && <Bio />}
    </>
  )
}

export default App
