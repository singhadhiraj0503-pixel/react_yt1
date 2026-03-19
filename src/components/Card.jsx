import React from 'react'
import './card.css'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
  console.log(props);
  

  return (
    <div className="card">
      <div className="top">
        <div className="inner-top">
          <img src={props.logo} alt="" />
          <button>Save <Bookmark size={16} /></button>
        </div>
        <div className="center">
          <h3>{props.company} <span>{props.posted}</span></h3>
          <h2>{props.post}</h2>
          <div className="mid">
            <p>{props.tag1}</p>
            <p>{props.tag2}</p>
          </div>
        </div>
      </div>
      <div className="bottom">
        <div className="text">
          <h4>{props.pay}</h4>
          <p>{props.location}</p>
        </div>
        <button>Apply Now</button>
      </div>
    </div>
  )
}

export default Card