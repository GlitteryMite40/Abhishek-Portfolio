import React from 'react'

const Box = ({ data }) => {
  return (
    <div className="bg-black w-250 rounded-lg h-fit border-2 border-white text-xl text-white p-4 transition-all duration-300 hover:shadow-lg hover:shadow-white/50">
      {data}
    </div>
  )
}

export default Box