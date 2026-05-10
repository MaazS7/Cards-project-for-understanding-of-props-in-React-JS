import React from 'react'
import RightCard from './RightCard'

const rightContent = (props) => {
  return (
    <div className='h-full w-3/4 flex gap-5'>
      
      {props.users.map((card)=>{
        return <RightCard img={card.img} />
      })}


    </div>
  )
}

export default rightContent