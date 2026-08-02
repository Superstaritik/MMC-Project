import React from 'react'
import Navbar from '../components/dashboard/Navbar'
import Hero from '../components/dashboard/Hero'
import WhyUseMMC from '../components/dashboard/WhyUseMMC'
import ServiceCategories from '../components/dashboard/ServiceCategories'
import PopularPackages from '../components/dashboard/PopularPackages'
import Testimonials from '../components/dashboard/Testimonials'
import EmergencySOS from '../components/dashboard/EmergencySOS'
import Footer from '../components/dashboard/Footer'

const Home = () => {
  
  return (
    <div>
      <Navbar/>
      <Hero/>
      <ServiceCategories/>
      <PopularPackages/>
       <WhyUseMMC />
       <Testimonials/>
       <EmergencySOS/>
       <Footer/>
    </div>
  )
}

export default Home