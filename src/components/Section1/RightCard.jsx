import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (Props) => {
  return (
    <div className='h-[380] md:h-[430] w-72 min-w-[288px] overflow-hidden rounded-3xl relative shrink-0 shadow-md bg-white flex flex-col'>
      <div className='w-full h-1/2 md:h-[55%] overflow-hidden'>
        <img className='w-full h-full object-cover object-center' src={Props.img} alt="" />
      </div>
      <div className='w-full h-1/2 md:h-[45%]'>
        <RightCardContent intro={Props.intro} number={Props.number} tag={Props.tag} color={Props.color} />
      </div>
    </div>
  )
}

export default RightCard