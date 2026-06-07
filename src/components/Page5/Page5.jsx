import React from 'react';
import ProjectBox from './ProjectBox'; // Adjust path if needed

const Page5 = () => {
  const projectsData = [
    {
      title: "Tesla Tower Prototype",
      description: "A working prototype exploring wireless energy transmission concepts using high-voltage circuits.",
      tags: ["Electronics", "Circuit Design"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
        </svg>
      )
    },
    {
      title: "GPS-Enabled Helmet",
      description: "Smart helmet powered by Raspberry Pi with GPS tracking for enhanced rider safety.",
      tags: ["Raspberry Pi"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      )
    },
    {
      title: "C++ Billing System",
      description: "A mart billing system built in C++ featuring file handling, inventory management, and receipt generation.",
      tags: ["C++", "File Handling", "OOP"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      )
    },
    {
      title: "Race Bot",
      description: "An Arduino-powered race bot developed collaboratively for inter-college robotics competitions.",
      tags: ["Arduino", "Circuit Design", "C"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 10.875a2.625 2.625 0 115.25 0 2.625 2.625 0 01-5.25 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 2.25c-1.892 0-3.758.11-5.593.322C5.307 2.7 4.5 3.65 4.5 4.757V19.5a2.25 2.25 0 002.25 2.25h10.5a2.25 2.25 0 002.25-2.25V4.757c0-1.108-.806-2.057-1.907-2.185A48.507 48.507 0 0012 2.25z" />
        </svg>
      )
    },
    {
      title: "Mini Games",
      description: "Interactive mini games built using Scratch and TurboWarp, exploring game mechanics, animations, and logic-based programming.",
      tags: ["Scratch", "TurboWarp", "Game Design"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M14.25 8.25H9.75M12 10.5V6m-6 6h12a2.25 2.25 0 002.25-2.25V7.5A2.25 2.25 0 0018 5.25H6A2.25 2.25 0 003.75 7.5v2.25A2.25 2.25 0 006 12z" />
        </svg>
      )
    },
    {
      title: "Hydraulic Robotic Hand",
      description: "A functional robotic hand prototype powered by hydraulics using syringes and coloured water to demonstrate fluid mechanics.",
      tags: ["Hydraulics", "Prototyping", "Physics"],
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3m3.15-3v-1.5a1.575 1.575 0 013.15 0v1.5m-3.15 0l.075 5.925m3.075.75V4.575m0 0a1.575 1.575 0 013.15 0V15M6.9 7.575a1.575 1.575 0 10-3.15 0v8.175a6.75 6.75 0 006.75 6.75h2.018a5.25 5.25 0 003.712-1.538l1.732-1.732a5.25 5.25 0 001.538-3.712l.003-2.024a.668.668 0 01.3-.56l1.724-1.096a1.5 1.5 0 00.706-1.277L21 12.392c0-.52-.39-1.02-1-1.02h-4.387" />
        </svg>
      )
    }
  ];

  return (
   <div className="pt-20">
     <div className="min-h-screen bg-black p-8 md:p-16 lg:p-24 font-sans text-white selection:bg-white/20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 tracking-wide">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {projectsData.map((project, index) => (
            <ProjectBox
              key={index}
              title={project.title}
              description={project.description}
              tags={project.tags}
              icon={project.icon}
            />
          ))}
        </div>
      </div>
    </div>
   </div>
  );
};

export default Page5;