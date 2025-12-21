import React from 'react'
import bgd from '../../assets/images/bag.png'
function Hear() {
  return (
    <div className='p-[20px] h-[88vh] flex items-center flex-wrap justify-around'>
      <div className="bgd"><img className='w-[320px] md:w-[320px] lg:w-[380px]' src={bgd} alt="" /></div>
      <div className="parag w-full md:w-full lg:w-[35%] px-4 text-justify">
        <h2 className='h1 pb-[15px]'>Serious Flavor. Zero Waiting.</h2>
        <p className='text-stone-300'>
          Freshly prepared meals, crafted with quality ingredients and packed with flavor, delivered straight to your door—wherever you are.
        </p>
      </div>
    </div>
  )
}

export default Hear