import React from 'react'
import Btn from './Btn'

const Left = () => {
  return (
    <div className='flex flex-col w-full lg:w-[50%] gap-6 py-6 lg:py-20 items-center lg:items-start text-center lg:text-left'>
        <h4 className='text-3xl sm:text-4xl font-medium tracking-tight'>I <span className='text-2xl sm:text-3xl'>am</span> Abhishek</h4>
        <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight'>
          Aspiring <br className="hidden sm:block" /> Software Engineer
        </h1>
        <p className='text-sm sm:text-base md:text-lg text-neutral-300 max-w-xl leading-relaxed'>
          Building smart and scalable solutions through modern technologies and efficient development practices. And combining creativity and logic to develop seamless, user-focused digital experiences.
          <span style={{ animation: "blink 1s step-start infinite" }} className='text-lg font-bold'> __</span>
        </p>
        <div className='flex gap-4 mt-2 justify-center lg:justify-start'>
          <a href="https://www.linkedin.com/in/abhishek-paste-019993362/" target="_blank" rel="noopener noreferrer">
            <button className='shadow-md hover:shadow-indigo-500/20 active:scale-95 transition-all w-12 h-12 rounded-full bg-white flex items-center justify-center cursor-pointer'>
              <img src="https://static.vecteezy.com/system/resources/previews/023/986/980/non_2x/linkedin-logo-linkedin-logo-transparent-linkedin-icon-transparent-free-free-png.png" alt="LinkedIn" className="w-6 h-6 object-contain" />
            </button>
          </a>
          <a href="https://github.com/GlitteryMite40" target="_blank" rel="noopener noreferrer">
            <button className='shadow-md hover:shadow-indigo-500/20 active:scale-95 transition-all w-12 h-12 rounded-full bg-white border-4 border-solid border-white flex items-center justify-center cursor-pointer'>
              <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" className="w-6 h-6 object-contain" />
            </button>
          </a>
        </div>
        <div className='mt-8 lg:mt-12'>
          <Btn/>
        </div>
    </div>
  )
}

export default Left