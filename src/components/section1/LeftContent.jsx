import React from 'react'
import { ArrowUpRight } from 'lucide-react';

const leftContent = () => {
  return (
    <div className='h-full flex flex-col justify-between w-1/3' >
      
      <div className='mt-15'>
        <h3 className='mb-7 text-5xl font-bold'>Prospective <br /> <span> Customer </span> <br />Segmentation</h3>
        <p className='text-xl font-medium text-gray-600'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fuga, nihil. Laborum, consectetur odio! Expedita fugit, dicta assumenda iusto facere beatae?</p>
      </div>

      <div className='text-90xl '>
        <ArrowUpRight size={72} />
      </div>


    </div>
  )
}

export default leftContent