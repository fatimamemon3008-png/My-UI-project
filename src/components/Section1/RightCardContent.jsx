import React from 'react'

const RightCardContent = (Props) => {
  return (
        <div className='absolute top-0 left-0 h-full w-full p-8  flex flex-col justify-between'>
            <h2 className='bg-white rounded-full h-12 w-12 flex justify-center items-center text-xl font-semibold'>{Props.number}</h2>
            <div>
                <p className='text-xl leading-relaxed text-white mb-15'>{Props.intro}</p>
               <div className='flex justify-between'>
                  <button style={{backgroundColor:Props.color}} className='px-8 py-3 rounded-full font-medium text-white flex items-center'>{Props.tag}</button>
                   <button style={{backgroundColor:Props.color}} className='px-4 py-2 rounded-full font-medium text-white'>
                      <i className="ri-arrow-right-line"></i>
                    </button> 
               </div> 
           </div> 
        </div>
  )
}

export default RightCardContent
