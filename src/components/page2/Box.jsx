import React from 'react'

const Box = ({ data }) => {
  return (
    <div className="bg-black w-full rounded-2xl h-fit border border-white/30 hover:border-white text-base sm:text-lg md:text-xl text-white p-5 sm:p-6 transition-all duration-300 hover:shadow-lg hover:shadow-white/20 leading-relaxed">
      {data}
    </div>
  )
}

export default Box