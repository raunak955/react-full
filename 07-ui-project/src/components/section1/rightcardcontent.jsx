import React from 'react'
import { MoveRight } from 'lucide-react';

const Rightcardcontent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
         <h2 className='bg-white text-2xl font-semi-bold rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
         <div>
          <p className='text-lg leading-relaxed text-white mb-14'>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Consequuntur, libero. Voluptate earum numquam temporibus pariatur.</p>
          <div className='flex justify-between'>
          <button style={{backgroundColor:props.color}} className=' text-white font-medium px-6 py-2 rounded-full'>{props.tag}</button>
          <button className='bg-blue-600 text-white font-medium px-5 py-2 rounded-full ' ><MoveRight /></button>
         </div>
         </div>

      
      </div>
  )
}

export default Rightcardcontent
