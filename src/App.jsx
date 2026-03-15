import React from 'react'
import Navbar from './components/Navbar.jsx'
import HeroBanner from './components/HeroBanner.jsx'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroBanner />
      <div className='w-full h-screen bg-indigo-200'></div>
    </div>
  )
}

export default App
