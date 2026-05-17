import React from 'react'
import RightCard from './RightCard'

const RightContent = (Props) => {
    console.log(Props.users.color)
  return (
    <div id='right' className='h-auto md:h-full p-2 md:p-6 w-full max-w-ful md:w-2/3 flex flex-nowrap gap-5 overflow-x-auto rounded-4xl py-4 no-scrollbar shrink-0 items-start'>
        {Props.users.map(function(elem,idx) {

            return <RightCard key={idx} color={elem.color} img={elem.img} intro={elem.intro} number={elem.number} tag={elem.tag}/> 
        })}
    </div>
  )
}

export default RightContent

