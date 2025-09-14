 import React from 'react'
 import { IoIosReturnRight } from "react-icons/io";
 
 const Button = ({title='Get started'}) => {
   return (
     <div className='flex justify-between w-40 px-4 py-1 text-black rounded-full bg-zinc-100'>
        <span className='text-sm font-semibold '> {title}</span>
        <IoIosReturnRight />
       
     </div>
   )
 }
 
 export default Button;


