import React from 'react'
import Leftup from './Leftup'
import Arrow from './Arrow'

const LeftContent = () => {
  return (
    <div className='h-full w-full md:w-1/3 flex flex-col justify-between gap-6 md:gap-0'>
         <Leftup />
         <Arrow />
    </div>
  )
}

export default LeftContent 