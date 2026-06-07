import React from 'react'
import Left from './Left'
import Right from './Right'

const Content = () => {
  return (
    <div className='bg-black text-white flex h-screen'>
        <Left />
        <Right />
    </div>
  )
}

export default Content