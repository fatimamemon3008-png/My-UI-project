import React from 'react'
import Leftup2 from './Leftup2'
import Leftdown from './Leftdown'

const LeftSide = () => {
  return (
    <div className='w-full md:max-w-2xl flex flex-col justify-between gap-10'>
      <Leftup2 />
      <Leftdown />
    </div>
  )
}

export default LeftSide
