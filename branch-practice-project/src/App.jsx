import { useState } from 'react'
import React from 'react';
import './components/Navbar.css';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Bio from './components/Bio.jsx';
import BioLink from './components/BioLink.jsx';
import Contact from './components/Contact.jsx';
import ContactLink from './components/ContactLink.jsx';
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('bio')

  return (
    <>
     <nav className="navbar">
      <div className="navbar-logo">
        <a href="/">Character Wiki</a>
      </div>
      
      <ul className="navbar-links">
        <Home onClick={() => setActivePage('home')} />
        <About />
        <BioLink onClick={() => setActivePage('bio')} />
        <ContactLink onClick={() => setActivePage('contact')} />
      </ul>
    </nav>
    {activePage === 'bio' && <Bio />}
    {activePage === 'contact' && <Contact />}
    </>
  )
}

export default App
