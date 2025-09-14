


import React from 'react'
import Button from './Button'

const Stripe = ({ strr, mover }) => {
  return (
    <div className='w-full p-20 h-[15rem] text-white'>
      <div
        onMouseEnter={mover} // ✅ trigger mover on hover
        className='flex items-center justify-between max-w-screen-xl mx-auto'
      >
        <h1 className='text-5xl font-semibold text-white capitalize'>
          {strr.title}
        </h1>

        <div className='w-1/3 dets'>
          <p className='mb-10'>{strr.description}</p>

          <div className='flex items-center justify-between'>
            {strr.live && <Button title="Live Demo" />}
            {strr.case && <Button title="Case Study" />}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Stripe;


