import React from 'react'
import { Sparkles } from 'lucide-react';


const Leftup2 = () => {
  return (
    <div className='w-full'>
        <h1 className='text-3xl md:text-5xl leading-tight font-bold mb-6'>E-com market is expected <br /> to exceed <span className='bg-lime-300 rounded-full px-3 py-1 text-2xl md:text-4xl inline-block'>$300B</span> in 2027</h1>
      <div className='flex gap-4 items-start'>
        <div>
           <Sparkles className='font-bold h-6 w-6' />
        </div>
        <p className='text-lg md:text-2xl mb-2 text-gray-700 leading-relaxed'>In india MSME contribution to eTalling sales <br />is expected to grow between 60-70% <br /> annually to reach USD50Bn by FY 2027</p>
      </div>
    </div>
  )
}

export default Leftup2