import React from 'react'
import Navbar from './components/Navbar.jsx'
import HeroBanner from './components/HeroBanner.jsx'

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Aboutus from './components/Aboutus.jsx';
import Services from './components/Services.jsx';
import Gallery from './components/Gallery.jsx';

const App = () => {
  return (
    <div>
      <Navbar />
      <HeroBanner />
      <Aboutus />
      <Services />
      <Gallery />
    </div>
  )
}

export default App
