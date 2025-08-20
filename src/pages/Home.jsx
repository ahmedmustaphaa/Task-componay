import React from 'react'
import Navbar from '../component/Navbar'
import Hero from '../component/Hero'
import CompanyShowcaseGrid from '../component/CompanyHighlights'
import SharePriceSection from '../component/SharePriceSection'
import Footer from '../component/Footer'

function Home() {
  return (
    <div>
        <Navbar/>
        <Hero/>
        <CompanyShowcaseGrid/>
        <SharePriceSection/>
        <Footer/>
      
    </div>
  )
}

export default Home
