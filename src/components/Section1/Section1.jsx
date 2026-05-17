import React from 'react'
import Navbar from './Navbar'
import Page1Content from './Page1Content'

const Section1 = (Props) => {
  return (
    <div className='border-mist-300 border-25 w-full max-w-[1440] mx-auto overflow-hidden'>
      <Navbar />
      <Page1Content users={Props.users}/>
    </div>
  )
}

export default Section1