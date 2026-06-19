import React from 'react'
import Left from './Left'
import Right from './Right'

const Content = () => {
  return (
    <div className='bg-black text-white flex flex-col lg:flex-row min-h-screen w-full items-center justify-center lg:justify-between py-10 lg:py-0 px-6 sm:px-12 lg:px-20 gap-10 lg:gap-0'>
        <Left />
        <Right />
    </div>
  )
}

export default Content