import React from 'react'
import RightCardContent from './RightCardContent'

const RightCard = (Props) => {
  return (
    <div className='h-96 md:h-[440] w-72 min-w-[288px] overflow-hidden rounded-3xl relative shrink-0 shadow-md bg-white'>      
      <img className='w-full h-full object-cover object-center absolute top-0 left-0' src={Props.img} alt="" />
      
      <div className='absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent'></div>
        <RightCardContent intro={Props.intro} number={Props.number} tag={Props.tag} color={Props.color} />
      </div>
  )
}

export default RightCard