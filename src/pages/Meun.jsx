import React from 'react'
import { ApiMeun } from '../assets/assets'
import CredOffer from '../composont/CredOffer'

function Meun() {
  return (
    <div className="w-full py-[20px] flexw gap-8">
        {ApiMeun.map((x,index)=><CredOffer key={index} imag={x.img} Tatel={x.tel} prix={x.prix}/>)}
    </div>
  )
}

export default Meun