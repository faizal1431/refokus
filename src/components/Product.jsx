import React from 'react'

const Product = ({val}) => {
  return (
    <div className=' w-[16.66%] px-4 py-4 border-t-[1.2px] border-b-[1.2px] border-r-[1.2px] mx-w-70 flex item-center justify-between border-zinc-700'>
      <img src={val.url} alt="" />
      <span className='font-semibold text-white'>{val.number}</span>
  
    </div>
  )
}

export default Product

