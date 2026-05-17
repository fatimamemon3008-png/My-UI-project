import React from 'react'
import RightContent from './RightContent'
import LeftContent from './LeftContent'

const Page1Content = (Props) => {
  return (
    <div className='w-full max-w-full pb-16 pt-6 flex flex-col md:flex-row h-auto md:h-[90vh] px-6 md:px-18 gap-6 md:gap-10 items-start md:items-center overflow-hidden'>
         <LeftContent />
         <RightContent users={Props.users}/>

    </div>
  )
}

export default Page1Content 