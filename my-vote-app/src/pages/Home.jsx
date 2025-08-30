import React from 'react'
import Header from '../components/Header'
import About from '../components/About'
import FAQ from '../components/FAQ'
import Hero from '../components/Hero'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Header/>
        <Hero/>
        <About/>
        <FAQ/>
        <Footer/>
    </div>
  )
}

export default Home