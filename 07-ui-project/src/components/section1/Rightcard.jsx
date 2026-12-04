import React from 'react'

import Rightcardcontent from './rightcardcontent';

const Rightcard = (props) => {
  return (
    <div className='h-full w-80 shrink-0 relative overflow-hidden rounded-4xl'>
      <img className='h-full w-full object-cover rounded-4xl overflow-hidden relative' 
      src={props.img} alt="" />

     <Rightcardcontent id={props.id} color={props.color} tag={props.tag}/>  
    </div>
  )
}

export default Rightcard
