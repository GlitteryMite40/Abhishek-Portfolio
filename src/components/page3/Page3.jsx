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
      skills: ["HTML", "Figma"]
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
    <div className="bg-black w-full min-h-screen flex flex-col text-white pt-33 py-12">
  {/* Added 'mb-12' (margin-bottom) here to create the space */}
  <div className="text-6xl font-bold px-10 mb-11">
    Skills
  </div>
  
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 px-10 gap-6">
    {skillCategories.map((category, index) => (
      <Box2 
        key={index} 
        title={category.title} 
        skills={category.skills} 
      />
    ))}
  </div>
</div>
  )
}

export default Page3