import React from 'react'

const Nav = () => {
  return (
   <div className="nav w-full h-15 flex items-center justify-between px-10 ">
    <h1 className='text-2xl font-semibold tracking-tight'>Horizon Courts</h1>
    <div className="tags flex items-center gap-15 text-1xl">
        <a href="#" className='rounded-full border py-0.5 px-2 border-neutral-500'>About Us</a>
        <a href="#">Services</a>
        <a href="#">Couaches</a>
        <a href="#">Events</a>
        <a href="#">Contacts</a>
    </div>
    <button type="button" className='bg-[#0D1A2D] text-[1.1rem] font-extralight text-neutral-50 rounded-full border py-1.5 px-6'>Book Now <i class="ri-arrow-right-up-long-line"></i></button>
   </div>
  )
}

export default Nav