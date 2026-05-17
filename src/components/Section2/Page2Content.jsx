import React from 'react'
import LeftSide from './LeftSide'
import Rightimage from './Rightimage'

const Page2Content = () => {
  return (
    <div className=' pb-16 pt-6 flex items-center w-full flex-col md:flex-row justify-between px-4 md:px-18 py-6 md:py-16 gap-10 min-h-3/4'>
        <LeftSide />
        <Rightimage />
    </div>
  )
}

export default Page2Content