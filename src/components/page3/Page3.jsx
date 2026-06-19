import React from 'react'
import Box2 from './Box2'

const Page3 = () => {
    const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["C", "C++", "Python (Learning)"]
    },
    {
      title: "Core Concepts",
      skills: [
        "Data Structures & Algorithms", 
        "Object-Oriented Programming", 
        "File Handling in C/C++", 
        "Physics"
      ]
    },
    {
      title: "Hardware & Embedded",
      skills: ["Arduino", "Raspberry Pi", "Circuit Prototyping", "Hydraulics"]
    },
    {
      title: "Web & Design",
      skills: ["React.js", "HTML", "CSS (Tailwind) Basics", "Figma"]
    },
    {
      title: "Video Editing",
      skills: ["Adobe Premiere Pro", "Filmora"]
    },
    {
      title: "Tools",
      skills: ["Git & GitHub", "VS Code", "Antigravity"]
    },
    {
      title: "Mini Games",
      skills: ["Scratch", "TurboWarp"]
    }
  ];
  return (
    <div className="bg-black w-full min-h-screen flex flex-col text-white pt-28 pb-16">
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-12 lg:px-24">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-12 text-left">
          Skills
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <Box2 
              key={index} 
              title={category.title} 
              skills={category.skills} 
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Page3