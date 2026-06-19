import React from 'react'
import Box from './Box'

const Page2 = () => {
  const content = [
    { data: "I build software and hardware prototypes, including a C++ mart billing system, a Tesla Tower prototype, and a GPS-enabled helmet powered by Raspberry Pi." },
    { data: "Currently, I am strengthening my foundation in Python and exploring web design using Figma while improving my problem-solving skills." },
    { data: "I am focused on combining hardware and software to develop integrated systems that solve practical, real-world problems." }
  ];
  return (
    <div className='bg-black w-full min-h-screen flex flex-col items-center justify-start text-white pt-24 pb-12 px-6 sm:px-12 lg:px-24'>
      <div className='w-full max-w-4xl'>
        <h2 className='text-4xl sm:text-5xl font-bold mb-10 text-left w-full'>About Me</h2>
      </div>
      <div className='flex flex-col items-center gap-6 sm:gap-8 w-full max-w-4xl'>
        {content.map(function(elem,idx){
          return <div key={idx} className="w-full"><Box data={elem.data}/></div>
        })}
      </div>
    </div>
  )
}

export default Page2