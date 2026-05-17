import React from 'react'
import Arrow2 from './Arrow2'

const Leftdown = () => {
  return (
    <>
     <div className='flex flex-col sm:flex-row gap-5 w-full'>
         <div className='bg-blue-500 h-75 flex-col rounded-4xl  justify-between w-full sm:w-1/2 flex min-h-[220]'>
            <Arrow2 />
          <h2 className='text-white font-bold text-5xl p-6 mb-2 tracking-tight md:text-5xl'>26,7%</h2>
          <h6 className='text-white text-2xl px-8 py-3 leading-snug md:text-2xl opacity-90 mb-9'>Expected annual growth of eCom market size</h6>
        </div>
        <div  className='bg-lime-300  w-full h-75 flex-col rounded-4xl justify-between sm:w-1/2  min-h-[220]'>
          <Arrow2 />
          <h2 className='font-bold text-5xl p-6 mb-2 tracking-tight md:text-5xl'>25%</h2>
          <h6 className='text-2xl px-8 py-3 leading-snug md:text-2xl opacity-90 mb-9'>E-com share of the organized retail in 2020</h6>
        </div>
      </div>
    </>
  )
}

export default Leftdown
