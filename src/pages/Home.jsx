import React from 'react'
import Hear from '../composont/Home/Hear'
import Offers from "../composont/Home/Offers"
import About from '../composont/Home/About'
function Home() {
  return (
    <div>
     <Hear/>
     <h1 className="h1 text-center py-[20px]" id="offer">Special Offer As</h1>
     <Offers/>
     <h1 className="h1 text-center py-[20px]" id='about'>About Us </h1>
     <About/>
    </div>
  )
}

export default Home
