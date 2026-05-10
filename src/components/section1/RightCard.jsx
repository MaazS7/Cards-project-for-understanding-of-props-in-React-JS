import React from 'react'
import { ArrowRight } from 'lucide-react';

const RightCard = (props) => {
  return (
    <div className=' relative bg-amber-900 w-80 h-full p-6 flex flex-col justify-between  m-4.5 rounded-3xl overflow-hidden'>

        <img src={props.img} className='absolute inset-0 h-full w-full object-cover'/>

        <div className="absolute inset-0 bg-black/40"></div>

        <div className='absolute px-5 p-2  bg-white w-1 rounded-full flex items-center justify-center'>1</div>

        <div className='absolute bottom-5 left-4 right-4 z-10 flex flex-col gap-7'>

            <div className='text-white text-md leading-5 w-35 '>Lorem ipsum dolor sit amet consectetur adipisicing elit. At minima voluptas, ut delectus impedit consectetur.</div>


            <div className='flex justify-between'>
                <div className='bg-blue-500 rounded-2xl p-1 w-35 pl-2'>
                    SelfieFeed
                </div>

                <div className='bg-blue-500 rounded-full flex items-center justify-center px-1.5'>
                    <ArrowRight />
                </div>
            </div>


        </div>

        


    </div>
  )
}

export default RightCard