import React from 'react'

const Right2 = () => {
  return (
 <div className="h-[90%] w-[45%]  overflow-hidden text-white">
        <div className="right2 h-[60%] bg-center bg-cover rounded-3xl p-6 flex flex-col justify-between items-start">
          <button className="px-6 py-1.5 bg-amber-50/40 backdrop-blur-md rounded-full text-[15px]">
            Court Access
          </button>
          <p className="text-xl">Hourly Court Rental</p>
        </div>
        <div className="down flex items-end justify-evenly">
          <p className="text-black w-[60%] p-2">
            Step into a space built for players - to grow, compete, and thrive.
          </p>
          <div className="circle h-10 w-10 border-neutral-500/50 border rounded-full flex items-center justify-center">
            <i className="ri-arrow-left-long-line text-black text-2xl "></i>
          </div>
          <div className="circle h-10 w-10 border-neutral-500/50 border rounded-full flex items-center justify-center">
            <i className="ri-arrow-right-long-line text-black text-2xl"></i>
          </div>
        </div>
      </div>
  )
}

export default Right2