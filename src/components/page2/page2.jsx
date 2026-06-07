import React from 'react'
import Box from './Box'

const Page2 = () => {
  const content = [
    { data: "I build software and hardware prototypes, including a C++ mart billing system, a Tesla Tower prototype, and a GPS-enabled helmet powered by Raspberry Pi." },
    { data: "Currently, I am strengthening my foundation in Python and exploring web design using Figma while improving my problem-solving skills." },
    { data: "I am focused on combining hardware and software to develop integrated systems that solve practical, real-world problems." }
  ];
  return (
    <div className='bg-black w-full h-screen flex flex-col items-center justify-start gap-30  text-white pt-20'>
      <span className='text-5xl flex ps-18 font-bold bg-black pt-10 w-350'>About Me</span>
      <div className='flex flex-col items-center justify-evenly gap-10 w-350'>
      {content.map(function(elem,idx){
        return <div key={idx}><Box data={elem.data}/></div>
      })}
      </div>
    </div>
  )
}

export default Page2