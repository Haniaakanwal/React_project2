import React from 'react'

const right1 = () => {
  return (
      <div className="right1 h-[90%] w-[45%] bg-center bg-cover rounded-3xl p-6 flex justify-between flex-col items-start text-white">
        <button className="px-6 py-1.5 bg-amber-50/30 backdrop-blur-xs rounded-full text-[15px]">
          Training Programs
        </button>
        <div className="flex items-center justify-between w-full">
          <p className="w-55 text-xl leading-5">
            Programs designed for all ages and abilities.
          </p>

          <div className="circle h-10 w-10 bg-black rounded-full flex items-center justify-center">
            <i className="text-2xl ri-arrow-right-up-long-line"></i>
          </div>
        </div>
      </div>
  )
}

export default right1