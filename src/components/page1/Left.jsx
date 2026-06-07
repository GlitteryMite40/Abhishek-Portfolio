import React from 'react'
import Btn from './Btn'

const Left = () => {
  return (
    <div className='ps-11 pe-5 gap-5 py-20 flex flex-col w-fit '>
        <h4 className='text-4xl font-medium tracking-[-1px] '>I <span className='text-[35px]'>am</span> Abhishek</h4>
        <h1 className='text-6xl font-bold'>Aspiring <br /> Software Engineer</h1>
        <p className='text-lg '>Building smart and scalable solutions through modern technologies and efficient <br />development  practices. And combining creativity and logic to develop seamless, <br />user-focused digital experiences. <span style={{ animation: "blink 1s step-start infinite" }} className='text-lg'> __
        </span></p>
        <div className='flex w-24 h-1 gap-3 '>
          <a href="https://www.linkedin.com/in/abhishek-paste-019993362/" target="_blank" rel="noopener noreferrer">
            <button className='shadow-md active:scale-95 transition-all w-12 h-12 rounded-full bg-white flex items-center justify-center'>
              <img src="https://static.vecteezy.com/system/resources/previews/023/986/980/non_2x/linkedin-logo-linkedin-logo-transparent-linkedin-icon-transparent-free-free-png.png" alt="LinkedIn" />
            </button>
          </a>
          <a href="https://github.com/GlitteryMite40" target="_blank" rel="noopener noreferrer">
            <button className='shadow-md active:scale-95 transition-all w-12 h-12 rounded-full bg-white border-5 border-solid border-white flex items-center justify-center'>
              <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" />
            </button>
          </a>
        </div>
        <div className=' mt-20' >
      <Btn/>
      </div>
    </div>
  )
}

export default Left