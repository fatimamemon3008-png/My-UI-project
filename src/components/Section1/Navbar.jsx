import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-6 px-6 md:px-18 w-full max-w-[1440] mx-auto'>
        <h4 className='bg-black text-white px-6 py-2 rounded-full uppercase'>Target Audience</h4>
        <button className='bg-gray-200 uppercase px-6 py-2 rounded-full tracking-widest text-sm'>Digital Banking Platform</button>
    </div>
  )
}

export default Navbar
