import React from 'react'
import { Bookmark } from 'lucide-react';

const card = (props) => {
  return (
    <div className="card">
        <div className="top">
          <img src="https://thumbs.dreamstime.com/b/icons-sample-psost-setting-428651105.jpg" alt="" />
          <button> save<Bookmark size={15}/></button>
        </div>
      
      <div className="center">
      <h3>{props.company} <span>{props.date}</span></h3>
      <h2>{props.post}</h2>

      <div className='tag'>
        <h4>{props.tag1}</h4>
        <h4>{props.tag2}</h4>
      </div>

      </div>
      

      <div className="bottom">

          <div>
            <h3>{props.pay}</h3>
            <p>Mumbai, India</p>
          </div>
        
        <button>Apply Now</button>
      </div>
      </div>
  )
}

export default card
